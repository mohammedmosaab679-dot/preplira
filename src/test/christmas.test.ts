import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CHRISTMAS_QUESTIONS, countdown } from "@/lib/christmas";
import { CRATES, REWARD_TIERS } from "@/lib/credit-store";

const student = "00000000-0000-4000-8000-00000000c001";
const second = "00000000-0000-4000-8000-00000000c002";
const teacher = "00000000-0000-4000-8000-00000000c003";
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
async function christmas(open: boolean) {
  await admin();
  await db.exec(`CREATE OR REPLACE FUNCTION public.christmas_open() RETURNS boolean
    LANGUAGE sql STABLE SET search_path = '' AS $$ SELECT ${open} $$;`);
}

describe("Christmas question content", () => {
  it("has one question per keyed day, four distinct choices each", async () => {
    const sql = await readFile("drizzle/migrations/0024_christmas.sql", "utf8");
    const keyed = [...sql.matchAll(/\('(2026-12-\d\d)'::date, ([0-3])\)/g)].map((m) => m[1]);
    expect(keyed).toEqual(Object.keys(CHRISTMAS_QUESTIONS));
    expect(keyed.at(-1)).toBe("2026-12-26");
    for (const question of Object.values(CHRISTMAS_QUESTIONS)) {
      expect(new Set(question.choices).size).toBe(4);
      expect(question.stem.length).toBeGreaterThan(20);
    }
  });

  it("gives the Christmas crate the best odds of any crate", () => {
    const christmasCrate = CRATES.find((crate) => crate.id === "christmas")!;
    expect(christmasCrate.cost).toBe(4750);
    expect((christmasCrate.odds as readonly number[]).reduce((a, b) => a + b, 0)).toBe(10000);
    expect(christmasCrate.odds).toHaveLength(REWARD_TIERS.length);
    const top = (odds: readonly number[]) => odds.slice(3).reduce((a, b) => a + b, 0);
    for (const crate of CRATES.filter((c) => c.id !== "christmas"))
      expect(top(christmasCrate.odds)).toBeGreaterThan(top(crate.odds));
  });

  it("formats the countdown", () => {
    expect(countdown(3_909_000, 0)).toBe("1h 05m 09s");
    expect(countdown(0, 5)).toBe("0h 00m 00s");
  });
});

describe("Christmas on the server", () => {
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
      ('${student}','xmas@example.test','{"account_type":"student"}'),
      ('${second}','xmas2@example.test','{"account_type":"student"}'),
      ('${teacher}','xmas-teacher@example.test','{"account_type":"teacher"}');`);
  }, 60000);
  afterAll(async () => {
    await db?.close();
  });

  it("opens the first Christmas crate free, then charges 4,750 credits", async () => {
    await christmas(true);
    await as(student);
    const status = (await scalar("SELECT credit_store_status()")) as Record<string, unknown>;
    expect(status).toMatchObject({ christmasOpen: true, christmasFree: true });
    const first = (await scalar("SELECT draw_credit_store('christmas',gen_random_uuid())")) as {
      tier: number;
      status: { christmasFree: boolean };
    };
    expect(first.tier).toBeGreaterThanOrEqual(1);
    expect(first.status.christmasFree).toBe(false);
    await expect(
      db.exec("SELECT draw_credit_store('christmas',gen_random_uuid())"),
    ).rejects.toThrow("Not enough credits");
    await admin();
    expect(
      await scalar(
        `SELECT cost FROM credit_store_draws WHERE user_id='${student}' AND kind='christmas'`,
      ),
    ).toBe(0);
    await db.exec(`UPDATE profiles SET credits = credits + 4750 WHERE id='${student}'`);
    const before = Number(await scalar(`SELECT credits FROM profiles WHERE id='${student}'`));
    await as(student);
    const paid = (await scalar("SELECT draw_credit_store('christmas',gen_random_uuid())")) as {
      reward: string;
    };
    await admin();
    const gain = paid.reward.startsWith("credit") ? Number(paid.reward.slice(6)) : 0;
    expect(Number(await scalar(`SELECT credits FROM profiles WHERE id='${student}'`))).toBe(
      before - 4750 + gain,
    );
  });

  it("can save the Christmas-only top prize", async () => {
    await admin();
    await db.exec("UPDATE credit_store_draws SET tier = 5 WHERE kind = 'christmas'");
    expect(await scalar("SELECT max(tier) FROM credit_store_draws")).toBe(5);
  });

  it("refuses teachers and closes everything outside the window", async () => {
    await christmas(true);
    await as(teacher);
    await expect(
      db.exec("SELECT draw_credit_store('christmas',gen_random_uuid())"),
    ).rejects.toThrow("Student accounts only");
    await christmas(false);
    await as(second);
    await expect(
      db.exec("SELECT draw_credit_store('christmas',gen_random_uuid())"),
    ).rejects.toThrow("not available");
    const status = (await scalar("SELECT credit_store_status()")) as {
      christmasFree: boolean;
      wheelRewards: { reward: string }[];
    };
    expect(status.christmasFree).toBe(false);
    expect(status.wheelRewards.map((p) => p.reward)).not.toContain("xmasframe");
    await expect(db.exec("SELECT answer_christmas_question(0)")).rejects.toThrow(
      "no Christmas question",
    );
  });

  it("charges 3,000 credits for the Winter crate", async () => {
    expect(CRATES.find((crate) => crate.id === "winter")!.cost).toBe(3000);
    const buyer = "00000000-0000-4000-8000-00000000c004";
    await admin();
    await db.exec(`INSERT INTO auth.users VALUES ('${buyer}','winter@example.test','{"account_type":"student"}');
      UPDATE profiles SET credits = 2999 WHERE id='${buyer}'`);
    await as(buyer);
    await expect(
      db.exec("SELECT draw_credit_store('winter',gen_random_uuid())"),
    ).rejects.toThrow(/Not enough credits|not available/);
    if (Date.now() < Date.parse("2026-12-27T00:00:00+02:00")) {
      await admin();
      await db.exec(`UPDATE profiles SET credits = 3000 WHERE id='${buyer}'`);
      await as(buyer);
      const draw = (await scalar("SELECT draw_credit_store('winter',gen_random_uuid())")) as {
        reward: string;
      };
      await admin();
      const gain = draw.reward.startsWith("credit") ? Number(draw.reward.slice(6)) : 0;
      expect(Number(await scalar(`SELECT credits FROM profiles WHERE id='${buyer}'`))).toBe(gain);
    }
  });

  it("switches the daily wheel to Christmas prizes that add up to 100%", async () => {
    await christmas(true);
    await as(second);
    const status = (await scalar("SELECT credit_store_status()")) as {
      wheelRewards: { reward: string; weight: number }[];
    };
    expect(status.wheelRewards.map((p) => p.reward)).toContain("xmasframe");
    expect(status.wheelRewards.reduce((total, p) => total + p.weight, 0)).toBe(10000);
    const spin = (await scalar("SELECT draw_credit_store('wheel',gen_random_uuid())")) as {
      kind: string;
    };
    expect(spin.kind).toBe("wheel");
  });

  it("grades the daily question once and pays only a correct answer", async () => {
    await christmas(true);
    await admin();
    await db.exec(`CREATE OR REPLACE FUNCTION public.christmas_question_key(_day date) RETURNS integer
      LANGUAGE sql IMMUTABLE SET search_path = '' AS $$ SELECT 2 $$;`);
    await as(student);
    const status = (await scalar("SELECT christmas_question_status()")) as Record<string, unknown>;
    expect(status).toMatchObject({ open: true, result: null });
    await expect(db.exec("SELECT * FROM public.christmas_question_answers")).resolves.toBeDefined();
    await expect(
      db.exec(
        "INSERT INTO public.christmas_question_answers VALUES ('" +
          student +
          "', current_date, 2, true, 999)",
      ),
    ).rejects.toThrow();
    await expect(db.exec("SELECT christmas_question_key(current_date)")).rejects.toThrow();
    await expect(db.exec("SELECT answer_christmas_question(7)")).rejects.toThrow();
    await admin();
    const before = Number(await scalar(`SELECT credits FROM profiles WHERE id='${student}'`));
    await as(student);
    const wrong = await scalar("SELECT answer_christmas_question(1)");
    expect(wrong).toMatchObject({ correct: false, answer: 2, credits: 0 });
    expect(await scalar("SELECT answer_christmas_question(2)")).toEqual(wrong);
    await as(second);
    expect(await scalar("SELECT answer_christmas_question(2)")).toMatchObject({
      correct: true,
      credits: 100,
    });
    await admin();
    expect(Number(await scalar(`SELECT credits FROM profiles WHERE id='${student}'`))).toBe(before);
  });
});
