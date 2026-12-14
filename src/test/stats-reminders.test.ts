import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { COUNTED_PAGES, countedPage } from "@/lib/page-views";
import {
  VAPID_PUBLIC_KEY,
  isPushEndpoint,
  sendStreakReminders,
  vapidHeader,
} from "@/worker/reminders.mjs";

const student = "11111111-1111-4111-8111-111111111111";
const owner = "22222222-2222-4222-8222-222222222222";
const teacher = "33333333-3333-4333-8333-333333333333";
const endpoint = "https://fcm.googleapis.com/fcm/send/abc";

describe("visitor stats and streak reminders database", () => {
  let db: PGlite;
  const as = (id: string, role = "authenticated") =>
    db.exec(
      `RESET ROLE; SELECT set_config('request.jwt.claim.sub','${id}',false); SET ROLE ${role};`,
    );
  const rows = async <T>(sql: string) => (await db.query<T>(sql)).rows;

  beforeAll(async () => {
    db = new PGlite();
    await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role BYPASSRLS;CREATE SCHEMA auth;CREATE SCHEMA storage;
     CREATE TABLE auth.users(id uuid PRIMARY KEY,email text,raw_user_meta_data jsonb DEFAULT '{}');
     CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
     CREATE TABLE storage.buckets(id text PRIMARY KEY,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
     CREATE TABLE storage.objects(id uuid DEFAULT gen_random_uuid(),bucket_id text,name text);ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
     GRANT USAGE ON SCHEMA auth,storage,public TO anon,authenticated,service_role;GRANT SELECT,INSERT,DELETE ON storage.objects TO authenticated;`);
    const journal = JSON.parse(await readFile("drizzle/migrations/meta/_journal.json", "utf8"));
    for (const entry of journal.entries)
      await db.exec(await readFile(`drizzle/migrations/${entry.tag}.sql`, "utf8"));
    await db.exec(`INSERT INTO auth.users VALUES
      ('${student}','s@example.test','{"account_type":"student"}'),
      ('${owner}','o@example.test','{"account_type":"student"}'),
      ('${teacher}','t@example.test','{"account_type":"teacher"}');
      UPDATE public.profiles SET creator_mode = true WHERE id = '${owner}';`);
  }, 60000);
  afterAll(async () => {
    await db?.close();
  });

  it("counts known pages anonymously and ignores made-up ones", async () => {
    await as("", "anon");
    await db.exec(
      "SELECT record_page_view('/home'); SELECT record_page_view('/home'); SELECT record_page_view('/junk');",
    );
    await expect(db.query("SELECT * FROM page_views_daily")).rejects.toThrow(/permission denied/);
    await db.exec("RESET ROLE");
    expect(await rows("SELECT page, views, signed_in_views FROM page_views_daily")).toEqual([
      { page: "/home", views: 2, signed_in_views: 0 },
    ]);
  });

  it("counts the same pages in the browser and the database", async () => {
    const sql = await readFile("drizzle/migrations/0025_stats_and_reminders.sql", "utf8");
    const list = sql.slice(sql.indexOf("ALL (ARRAY["), sql.indexOf("]) THEN"));
    expect(new Set(list.match(/\/[a-z-]+/g))).toEqual(COUNTED_PAGES);
    expect(countedPage("/lesson/commas")).toBe("/lesson");
    expect(countedPage("/stats")).toBeUndefined();
  });

  it("shows stats to the creator account only", async () => {
    await as(student);
    await expect(db.query("SELECT owner_stats()")).rejects.toThrow(/Owner only/);
    await as(owner);
    const [row] = await rows<{ owner_stats: { students: number } }>("SELECT owner_stats()");
    // The creator account is left out: only the real student counts.
    expect(row?.owner_stats.students).toBe(1);
    await as(owner);
    await db.exec("SELECT record_page_view('/learn')");
    await db.exec("RESET ROLE");
    expect(await rows("SELECT page FROM page_views_daily WHERE page = '/learn'")).toEqual([]);
  });

  it("reminds only a student whose streak ends tonight, once a day", async () => {
    await as(student);
    await db.exec(`SELECT save_push_subscription('${endpoint}')`);
    await expect(
      db.query("SELECT save_push_subscription('https://evil.example/x')"),
    ).rejects.toThrow(/check constraint/);
    await expect(db.query("SELECT * FROM claim_streak_reminders(20)")).rejects.toThrow(
      /permission denied/,
    );
    await db.exec("RESET ROLE; SET ROLE service_role");
    expect(await rows("SELECT * FROM claim_streak_reminders(20)")).toEqual([]);
    await db.exec(`RESET ROLE; INSERT INTO student_check_ins VALUES
      ('${student}', (now() AT TIME ZONE 'Africa/Cairo')::date - 1, 3, 5); SET ROLE service_role`);
    expect(await rows("SELECT * FROM claim_streak_reminders(20)")).toEqual([{ endpoint }]);
    expect(await rows("SELECT * FROM claim_streak_reminders(20)")).toEqual([]);
  });

  it("does not store a device for a teacher", async () => {
    await as(teacher);
    await expect(db.query(`SELECT save_push_subscription('${endpoint}')`)).rejects.toThrow(
      /Student accounts only/,
    );
  });

  it("lets only the device's owner remove it", async () => {
    await as(owner);
    await db.exec(`SELECT delete_push_subscription('${endpoint}')`);
    await db.exec("RESET ROLE");
    expect(await rows("SELECT count(*)::int AS n FROM push_subscriptions")).toEqual([{ n: 1 }]);
    await as(student);
    await db.exec(`SELECT delete_push_subscription('${endpoint}')`);
    await db.exec("RESET ROLE");
    expect(await rows("SELECT count(*)::int AS n FROM push_subscriptions")).toEqual([{ n: 0 }]);
  });
});

describe("sending reminders", () => {
  const keys = async () => {
    const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, [
      "sign",
      "verify",
    ]);
    return { pair, jwk: await crypto.subtle.exportKey("jwk", pair.privateKey) };
  };

  it("only talks to browser push services", () => {
    expect(isPushEndpoint(endpoint)).toBe(true);
    expect(isPushEndpoint("https://web.push.apple.com/abc")).toBe(true);
    expect(isPushEndpoint("http://fcm.googleapis.com/x")).toBe(false);
    expect(isPushEndpoint("https://fcm.googleapis.com.evil.example/x")).toBe(false);
  });

  it("signs each request for that push service", async () => {
    const { pair, jwk } = await keys();
    const header = await vapidHeader(endpoint, jwk);
    const [, token, key] = header.match(/^vapid t=(.+), k=(.+)$/)!;
    expect(key).toBe(VAPID_PUBLIC_KEY);
    const [head, body, signature] = token!.split(".");
    expect(JSON.parse(Buffer.from(body!, "base64url").toString())).toMatchObject({
      aud: "https://fcm.googleapis.com",
    });
    expect(
      await crypto.subtle.verify(
        { name: "ECDSA", hash: "SHA-256" },
        pair.publicKey,
        Buffer.from(signature!, "base64url"),
        new TextEncoder().encode(`${head}.${body}`),
      ),
    ).toBe(true);
  });

  it("sends the claimed reminders and forgets devices that are gone", async () => {
    const { jwk } = await keys();
    const gone = "https://updates.push.services.mozilla.com/wpush/v2/old";
    const request = vi.fn(async (url: string, init?: RequestInit) => {
      if (url.includes("claim_streak_reminders"))
        return Response.json([{ endpoint }, { endpoint: gone }]);
      if (url === gone) return new Response(null, { status: 410 });
      return new Response(null, { status: init?.method === "DELETE" ? 204 : 201 });
    });
    const env = {
      SUPABASE_URL: "https://db.example",
      SUPABASE_SERVICE_ROLE_KEY: "secret",
      VAPID_PRIVATE_JWK: JSON.stringify(jwk),
    };
    expect(await sendStreakReminders(env, request as unknown as typeof fetch)).toEqual({
      sent: 1,
      removed: 1,
    });
    expect(request.mock.calls.some(([url, init]) => init?.method === "DELETE")).toBe(true);
  });
});
