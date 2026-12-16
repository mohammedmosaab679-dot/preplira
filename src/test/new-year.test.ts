import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CRATES } from "@/lib/credit-store";
import {
  NEW_YEAR_DISCOUNT,
  NEW_YEAR_END,
  NEW_YEAR_START,
  newYearActive,
  newYearCountdown,
  newYearDaysLeft,
  newYearPrice,
} from "@/lib/new-year";
import { siteNotifications } from "@/lib/site-notifications";
import { PRO_PLANS, WINTER_END } from "@/lib/winter-update";

describe("New Year update dates and prices", () => {
  it("runs from the start of 28 December to the end of 1 January, Cairo time", () => {
    expect(NEW_YEAR_START).toBe(Date.parse("2026-12-27T22:00:00Z"));
    expect(NEW_YEAR_END).toBe(Date.parse("2027-01-01T22:00:00Z"));
    expect(NEW_YEAR_START).toBeGreaterThan(WINTER_END);
    expect(newYearActive(NEW_YEAR_START - 1)).toBe(false);
    expect(newYearActive(NEW_YEAR_START)).toBe(true);
    expect(newYearActive(NEW_YEAR_END - 1)).toBe(true);
    expect(newYearActive(NEW_YEAR_END)).toBe(false);
    expect(newYearDaysLeft(NEW_YEAR_START)).toBe(5);
  });

  it("takes at least 30% off every plan, with prices ending in .99", () => {
    expect(NEW_YEAR_DISCOUNT).toBe(30);
    expect(PRO_PLANS.map((plan) => newYearPrice(plan.price))).toEqual([6.99, 16.99, 30.99, 55.99]);
    for (const plan of PRO_PLANS)
      expect(newYearPrice(plan.price)).toBeLessThanOrEqual(plan.price * 0.7 + 0.005);
  });

  it("counts down to midnight on 1 January, then stops", () => {
    const midnight = Date.parse("2027-01-01T00:00:00+02:00");
    expect(newYearCountdown(midnight - 90_061_000)).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
    expect(newYearCountdown(midnight)).toBeNull();
  });

  it("sells a 3,000-credit New Year crate with the Winter crate's odds", () => {
    const crate = CRATES.find((c) => c.id === "newyear")!;
    const winter = CRATES.find((c) => c.id === "winter")!;
    expect(crate.cost).toBe(3000);
    expect(crate.odds).toEqual(winter.odds);
  });

  it("puts the New Year update under the bell only while it runs", () => {
    const ids = (now: number) => siteNotifications(now).map((n) => n.id);
    expect(ids(NEW_YEAR_START + 1)).toContain("event-new-year-update-2027");
    expect(ids(NEW_YEAR_START - 1)).not.toContain("event-new-year-update-2027");
    expect(ids(NEW_YEAR_END)).not.toContain("event-new-year-update-2027");
  });
});

const student = "00000000-0000-4000-8000-00000000e001";
const teacher = "00000000-0000-4000-8000-00000000e002";
let db: PGlite;
async function as(id: string) {
  await db.exec(
    `RESET ROLE;SET ROLE authenticated;SELECT set_config('request.jwt.claim.sub','${id}',false);`,
  );
}
async function admin() {
  await db.exec("RESET ROLE");
}
async function scalar(sql: string) {
  return Object.values((await db.query<Record<string, unknown>>(sql)).rows[0]!)[0];
}
async function newYear(open: boolean) {
  await admin();
  await db.exec(`CREATE OR REPLACE FUNCTION public.new_year_open() RETURNS boolean
    LANGUAGE sql STABLE SET search_path = '' AS $$ SELECT ${open} $$;`);
}

describe("New Year crate on the server", () => {
  beforeAll(async () => {
    db = new PGlite();
    await db.exec(`CREATE ROLE anon;CREATE ROLE authenticated;CREATE ROLE service_role BYPASSRLS;CREATE SCHEMA auth;CREATE SCHEMA storage;
     CREATE TABLE auth.users(id uuid PRIMARY KEY,email text,raw_user_meta_data jsonb DEFAULT '{}');
     CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$SELECT nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
     CREATE TABLE storage.buckets(id text PRIMARY KEY,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
     CREATE TABLE storage.objects(id uuid DEFAULT gen_random_uuid(),bucket_id text,name text);ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
     GRANT USAGE ON SCHEMA auth,storage,public TO authenticated,service_role;GRANT SELECT,INSERT,DELETE ON storage.objects TO authenticated;`);
    const journal = JSON.parse(await readFile("drizzle/migrations/meta/_journal.json", "utf8"));
    for (const entry of journal.entries)
      await db.exec(await readFile(`drizzle/migrations/${entry.tag}.sql`, "utf8"));
    await db.exec(`INSERT INTO auth.users VALUES
      ('${student}','newyear@example.test','{"account_type":"student"}'),
      ('${teacher}','newyear-teacher@example.test','{"account_type":"teacher"}');`);
  }, 60000);
  afterAll(async () => {
    await db?.close();
  });

  it("keeps the real window in the migration", async () => {
    const sql = await readFile("drizzle/migrations/0029_new_year_crate.sql", "utf8");
    expect(sql).toContain("'2026-12-28 00:00:00+02'");
    expect(sql).toContain("'2027-01-02 00:00:00+02'");
  });

  it("charges 3,000 credits while the update runs", async () => {
    await newYear(true);
    await db.exec(`UPDATE profiles SET credits = 2999 WHERE id='${student}'`);
    await as(student);
    await expect(db.exec("SELECT draw_credit_store('newyear',gen_random_uuid())")).rejects.toThrow(
      "Not enough credits",
    );
    await admin();
    await db.exec(`UPDATE profiles SET credits = 3000 WHERE id='${student}'`);
    await as(student);
    const draw = (await scalar("SELECT draw_credit_store('newyear',gen_random_uuid())")) as {
      kind: string;
      reward: string;
    };
    expect(draw.kind).toBe("newyear");
    await admin();
    const gain = draw.reward.startsWith("credit") ? Number(draw.reward.slice(6)) : 0;
    expect(Number(await scalar(`SELECT credits FROM profiles WHERE id='${student}'`))).toBe(gain);
  });

  it("refuses teachers, and everyone outside the window", async () => {
    await newYear(true);
    await as(teacher);
    await expect(db.exec("SELECT draw_credit_store('newyear',gen_random_uuid())")).rejects.toThrow(
      "Student accounts only",
    );
    await newYear(false);
    await admin();
    await db.exec(`UPDATE profiles SET credits = 5000 WHERE id='${student}'`);
    await as(student);
    await expect(db.exec("SELECT draw_credit_store('newyear',gen_random_uuid())")).rejects.toThrow(
      "not available",
    );
  });

  it("still sells the other crates", async () => {
    await as(student);
    const draw = (await scalar("SELECT draw_credit_store('common',gen_random_uuid())")) as {
      kind: string;
    };
    expect(draw.kind).toBe("common");
  });
});
