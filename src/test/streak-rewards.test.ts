import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { streakDiscount } from "@/lib/streak-rewards";

const pro = "11111111-1111-4111-8111-111111111111";
const free = "22222222-2222-4222-8222-222222222222";

it("gives the discount for the agreed streak lengths", () => {
  expect([49, 50, 74, 75, 99, 100, 400].map(streakDiscount)).toEqual([0, 10, 10, 25, 25, 50, 50]);
});

describe("streak freeze", () => {
  let db: PGlite;
  const today = "(clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date";
  const missedYesterday = async (id: string) => {
    await db.exec(`RESET ROLE; DELETE FROM student_check_ins WHERE user_id='${id}';
      INSERT INTO student_check_ins VALUES ('${id}', ${today} - 2, 60, 5);`);
  };
  const checkIn = async (id: string) => {
    await db.exec(
      `RESET ROLE; SELECT set_config('request.jwt.claim.sub','${id}',false); SET ROLE authenticated;`,
    );
    return (await db.query<{ streak_days: number }>("SELECT * FROM check_in_student()")).rows[0]
      ?.streak_days;
  };
  const best = async () =>
    (await db.query<{ best_streak: number }>("SELECT best_streak()")).rows[0]?.best_streak;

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
      ('${pro}','p@example.test','{"account_type":"student"}'),
      ('${free}','f@example.test','{"account_type":"student"}');
      INSERT INTO pro_subscriptions (user_id, status, current_period_end)
      VALUES ('${pro}', 'active', now() + interval '30 days');`);
  }, 60000);
  afterAll(async () => {
    await db?.close();
  });

  it("resets a free student who missed a day, but remembers the best streak", async () => {
    await missedYesterday(free);
    expect(await checkIn(free)).toBe(1);
    expect(await best()).toBe(60);
  });

  it("keeps a Pro student's streak twice in a month, not a third time", async () => {
    // Pretend this many freezes were already used on other days of yesterday's month.
    const used = async (count: number) => {
      await db.exec(`RESET ROLE; DELETE FROM student_streak_freezes;
        INSERT INTO student_streak_freezes
        SELECT '${pro}', d::date
        FROM generate_series(date_trunc('month', (${today} - 1)::timestamp),
          date_trunc('month', (${today} - 1)::timestamp) + interval '27 days', interval '1 day') AS d
        WHERE d::date <> ${today} - 1 LIMIT ${count};`);
    };
    for (const [count, streak] of [
      [0, 61],
      [1, 61],
      [2, 1],
    ] as const) {
      await missedYesterday(pro);
      await used(count);
      expect(await checkIn(pro)).toBe(streak);
    }
  });

  it("does not let students edit their freezes", async () => {
    await checkIn(pro);
    await expect(db.query("DELETE FROM student_streak_freezes")).rejects.toThrow(
      /permission denied/,
    );
  });
});
