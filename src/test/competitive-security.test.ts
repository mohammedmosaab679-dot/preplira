import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { beforeAll, afterAll, describe, it, expect } from "vitest";
let db: PGlite;
const a = "00000000-0000-4000-8000-000000000001",
  b = "00000000-0000-4000-8000-000000000002",
  t = "00000000-0000-4000-8000-000000000003";
async function user(id: string) {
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
async function room(mode = "rain", solo = false) {
  return (await scalar(
    `SELECT public.create_competition_room('${a}','${mode}',${solo},'CODE${++code}','${JSON.stringify(Array.from({ length: mode === "full" ? 98 : 5 }, (_, i) => ({ id: "q" + i, answer: "0" })))}')`,
  )) as string;
}
let code = 0;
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
  await db.exec(
    `INSERT INTO auth.users VALUES('${a}','a@example.test','{"account_type":"student"}'),('${b}','b@example.test','{"account_type":"student"}'),('${t}','teacher@example.test','{"account_type":"teacher"}');`,
  );
}, 60000);
afterAll(async () => {
  await db?.close();
});
describe("Competitive credit security", () => {
  it("keeps profile rows private and preserves teacher rosters and the leaderboard", async () => {
    await admin();
    const classroom = "00000000-0000-4000-8000-000000000110";
    await db.exec(`
      INSERT INTO public.classrooms (id, teacher_id, title, join_code)
        VALUES ('${classroom}', '${t}', 'Security test classroom', 'PROFTEST');
      INSERT INTO public.classroom_members (class_id, student_id)
        VALUES ('${classroom}', '${a}');
    `);
    await db.exec("SET ROLE anon");
    await expect(db.query("SELECT id FROM public.profiles")).rejects.toThrow();
    await user(b);
    expect((await db.query("SELECT id FROM public.profiles ORDER BY id")).rows).toEqual([
      { id: b },
    ]);
    expect(
      await scalar(
        "SELECT count(*)::integer FROM public.student_credit_leaderboard_with_creator()",
      ),
    ).toBeGreaterThan(0);
    await user(t);
    expect((await db.query("SELECT id FROM public.profiles ORDER BY id")).rows).toEqual([
      { id: a },
      { id: t },
    ]);
  });

  it("keeps Creator test spending outside student balances and rankings", async () => {
    const creator = "00000000-0000-4000-8000-000000009905";
    await admin();
    await db.exec(
      `INSERT INTO auth.users VALUES ('${creator}','creator@example.test','{"account_type":"student"}')`,
    );
    await user(creator);
    await expect(
      db.exec(`UPDATE profiles SET creator_mode=true WHERE id='${creator}'`),
    ).rejects.toThrow();
    await expect(db.exec("SELECT draw_credit_store('master',gen_random_uuid())")).rejects.toThrow(
      "Not enough credits",
    );
    await admin();
    await db.exec(`UPDATE profiles SET creator_mode=true WHERE id='${creator}'`);
    await user(creator);
    expect(await scalar("SELECT credit_store_status()->>'creatorMode'")).toBe("true");
    expect(
      await scalar("SELECT draw_credit_store('master',gen_random_uuid())->'status'->>'balance'"),
    ).toBe("0");
    expect(await scalar("SELECT redeem_credit_reward('grammar-rescue')")).toBe(0);
    expect(await scalar("SELECT redeem_credit_reward('grammar-rescue')")).toBe(0);
    expect(await scalar(`SELECT lifetime_credits FROM profiles WHERE id='${creator}'`)).toBe(0);
    expect(
      await scalar("SELECT creator_mode FROM student_credit_leaderboard_with_creator() LIMIT 1"),
    ).toBe(true);
    await user(b);
    expect(await scalar("SELECT credit_store_status()->>'creatorMode'")).toBe("false");
  });

  it("charges a crate once and saves only one free wheel prize per Cairo day", async () => {
    const student = "00000000-0000-4000-8000-000000009904";
    const request = "00000000-0000-4000-8000-000000000020";
    await user(t);
    await expect(db.exec("SELECT draw_credit_store('wheel',gen_random_uuid())")).rejects.toThrow(
      "Student accounts only",
    );
    await admin();
    await db.exec(`INSERT INTO auth.users VALUES ('${student}','crate@example.test','{"account_type":"student"}');
      UPDATE profiles SET credits=250 WHERE id='${student}'`);
    await user(student);
    await expect(
      db.exec(`UPDATE profiles SET store_pro_discount=50 WHERE id='${student}'`),
    ).rejects.toThrow();
    await expect(db.exec("SELECT * FROM credit_store_draws")).rejects.toThrow();
    await expect(db.exec("SELECT draw_credit_store('master',gen_random_uuid())")).rejects.toThrow(
      "Not enough credits",
    );
    const draw = `SELECT draw_credit_store('common','${request}')`;
    const first = await scalar(draw);
    expect(await scalar(draw)).toEqual(first);
    const spin = "SELECT draw_credit_store('wheel',gen_random_uuid())";
    const daily = await scalar(spin);
    expect(daily).toMatchObject({ kind: "wheel", tier: expect.any(Number) });
    expect(await scalar(spin)).toEqual(daily);
    await admin();
    expect(
      await scalar(`SELECT count(*)::integer FROM credit_store_draws WHERE user_id='${student}'`),
    ).toBe(2);
    const balance = Number(await scalar(`SELECT credits FROM profiles WHERE id='${student}'`));
    await db.exec(
      `UPDATE profiles SET store_boost=4, store_boost_until=now()+interval '1 hour' WHERE id='${student}'`,
    );
    expect(await scalar(`SELECT award_practice_credits('${student}','practice:1',10)`)).toBe(
      balance + 40,
    );
    expect(await scalar(`SELECT award_practice_credits('${student}','practice:2',40)`)).toBe(
      balance + 100,
    );
  });

  it("saves or trades only duplicate discounts and multipliers, exactly once", async () => {
    const student = "00000000-0000-4000-8000-000000009906";
    await admin();
    await db.exec(`INSERT INTO auth.users VALUES ('${student}','duplicates@example.test','{"account_type":"student"}');
      UPDATE profiles SET credits=10000,store_pro_discount=50,store_boost=2,
      store_boost_until=now()+interval '1 hour' WHERE id='${student}'`);
    const oldExpiry = await scalar(`SELECT store_boost_until FROM profiles WHERE id='${student}'`);
    await user(student);
    // Choose deterministic rolls on the normal crate odds tables.
    const draw = async (
      range: [number, number],
      prize: number,
      pool: number,
      id: string,
      kind = "master",
    ) => {
      const found = await scalar(`SELECT i FROM generate_series(1,1000) AS i
        CROSS JOIN LATERAL (SELECT setseed(i::float8/1000) AS reset) s
        CROSS JOIN LATERAL (SELECT floor(random()*10000+i*0) AS tier_roll,
          floor(random()*${pool}) AS prize_roll FROM (SELECT s.reset) AS seeded) r
        WHERE tier_roll >= ${range[0]} AND tier_roll < ${range[1]} AND prize_roll = ${prize}
        LIMIT 1`);
      expect(found).toBeTruthy();
      await db.exec(`SELECT setseed(${found}::float8/1000)`);
      return scalar(`SELECT draw_credit_store('${kind}','${id}')`);
    };
    const discount = "00000000-0000-4000-8000-000000000030";
    const boost = "00000000-0000-4000-8000-000000000031";
    const credits = "00000000-0000-4000-8000-000000000032";
    const act = (id: string, action: string) =>
      scalar(`SELECT resolve_credit_store_duplicate('${id}','${action}')`);

    expect(await draw([9500, 10000], 1, 4, discount)).toMatchObject({
      reward: "pro50",
      duplicate: { id: discount, tradeCredits: 500 },
      status: { balance: 7000 },
    });
    await user(b);
    await expect(act(discount, "trade")).rejects.toThrow("Saved reward not found");
    await user(student);
    expect(await act(discount, "save")).toMatchObject({ savedRewards: [{ id: discount }] });
    await expect(act(discount, "use")).rejects.toThrow("already have this discount");
    expect(await act(discount, "trade")).toMatchObject({ balance: 7500, savedRewards: [] });
    expect(await act(discount, "trade")).toMatchObject({ balance: 7500 });

    expect(await draw([7800, 9500], 0, 4, boost)).toMatchObject({
      reward: "boost2",
      duplicate: { id: boost, tradeCredits: 300 },
      status: { balance: 4500 },
    });
    expect(await scalar(`SELECT store_boost_until FROM profiles WHERE id='${student}'`)).toEqual(
      oldExpiry,
    );
    await expect(act(boost, "use")).rejects.toThrow("active boost ends");
    expect(await act(boost, "save")).toMatchObject({ savedRewards: [{ id: boost }] });

    await admin();
    await db.exec(
      `UPDATE profiles SET store_boost_until = now()-interval '1 second' WHERE id='${student}'`,
    );
    await user(student);
    expect(await act(boost, "use")).toMatchObject({ boost: 2, savedRewards: [] });
    expect(await act(boost, "trade")).toMatchObject({ balance: 4500, boost: 2 });
    expect(await draw([7800, 9500], 1, 4, credits)).toMatchObject({
      reward: "credit300",
      duplicate: null,
      status: { balance: 1800, savedRewards: [] },
    });
    const legendary = "00000000-0000-4000-8000-000000000033";
    await expect(db.exec(`SELECT draw_credit_store('legendary','${legendary}')`)).rejects.toThrow(
      "Not enough credits",
    );
    await admin();
    await db.exec(`UPDATE profiles SET credits=2000 WHERE id='${student}'`);
    await user(student);
    expect(await draw([9740, 9850], 0, 4, legendary, "legendary")).toMatchObject({
      kind: "legendary",
      tier: 4,
      reward: "credit500",
      status: { balance: 500 },
    });
    await admin();
    await db.exec(`DELETE FROM auth.users WHERE id='${student}'`);
  });

  it("blocks browser grading, secret papers and credit changes", async () => {
    await user(a);
    await expect(
      db.exec(`SELECT public.save_competition_answer('${a}',gen_random_uuid(),0,'0',true)`),
    ).rejects.toThrow();
    await expect(db.exec("SELECT * FROM competition_papers")).rejects.toThrow();
    await expect(db.exec(`UPDATE profiles SET credits=9999 WHERE id='${a}'`)).rejects.toThrow();
    await expect(
      db.exec(`UPDATE profiles SET lifetime_credits=9999 WHERE id='${a}'`),
    ).rejects.toThrow();
    await expect(db.exec(`INSERT INTO profiles(id) VALUES('${a}')`)).rejects.toThrow();
  });
  it("requires student membership, both ready and the host to start", async () => {
    await admin();
    await expect(
      db.exec(`SELECT create_competition_room('${t}','rain',true,'TEACHER','[{}]')`),
    ).rejects.toThrow();
    const id = await room();
    await db.exec(`SELECT join_competition_room('${b}','CODE${code}')`);
    await expect(db.exec(`SELECT start_competition('${a}','${id}')`)).rejects.toThrow();
    await db.exec(
      `SELECT ready_competition('${a}','${id}');SELECT ready_competition('${b}','${id}')`,
    );
    await expect(db.exec(`SELECT start_competition('${b}','${id}')`)).rejects.toThrow();
    await db.exec(`SELECT start_competition('${a}','${id}')`);
    await expect(
      db.exec(`SELECT save_competition_answer('${a}','${id}',0,'0',true)`),
    ).rejects.toThrow();
    await db.exec(
      `UPDATE competition_rooms SET starts_at=now()-interval '1 second',ends_at=now()+interval '599 seconds' WHERE id='${id}'`,
    );
    await db.exec(`SELECT save_competition_answer('${a}','${id}',0,'0',true)`);
    await expect(
      db.exec(`SELECT save_competition_answer('${a}','${id}',0,'0',true)`),
    ).rejects.toThrow();
    await expect(
      db.exec(`SELECT save_competition_answer('${b}','${id}',3,'0',true)`),
    ).rejects.toThrow();
    await db.exec(
      `SELECT save_competition_answer('${b}','${id}',0,'1',false);SELECT finish_competition('${a}','${id}');SELECT finish_competition('${b}','${id}')`,
    );
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${a}'`)).toBe(3);
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${b}'`)).toBe(0);
    await db.exec(`SELECT finish_competition('${a}','${id}')`);
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${a}'`)).toBe(3);
  });
  it("enforces module boundaries, shared breaks and expiry", async () => {
    await admin();
    const id = await room("full", true);
    await db.exec(
      `UPDATE competition_rooms SET starts_at=now()-interval '1921 seconds',ends_at=now()+interval '6719 seconds' WHERE id='${id}'`,
    );
    await expect(
      db.exec(`SELECT save_competition_answer('${a}','${id}',0,'0',true)`),
    ).rejects.toThrow();
    await db.exec(`SELECT save_competition_answer('${a}','${id}',27,'0',true)`);
    await db.exec(
      `UPDATE competition_rooms SET starts_at=now()-interval '3841 seconds' WHERE id='${id}'`,
    );
    await expect(
      db.exec(`SELECT save_competition_answer('${a}','${id}',54,'0',true)`),
    ).rejects.toThrow();
    await db.exec(
      `UPDATE competition_rooms SET ends_at=now()-interval '1 second' WHERE id='${id}'`,
    );
    await expect(
      db.exec(`SELECT save_competition_answer('${a}','${id}',27,'0',true)`),
    ).rejects.toThrow();
    await db.exec(`SELECT finish_competition('${a}','${id}')`);
  });
  it("splits ties once and settles an offline friend without empty-run bonuses", async () => {
    await admin();
    const beforeA = Number(await scalar(`SELECT credits FROM profiles WHERE id='${a}'`));
    const beforeB = Number(await scalar(`SELECT credits FROM profiles WHERE id='${b}'`));
    const id = await room();
    await db.exec(
      `SELECT join_competition_room('${b}','CODE${code}');SELECT ready_competition('${a}','${id}');SELECT ready_competition('${b}','${id}');SELECT start_competition('${a}','${id}');UPDATE competition_rooms SET starts_at=now()-interval '1 second',ends_at=now()+interval '599 seconds' WHERE id='${id}';SELECT save_competition_answer('${a}','${id}',0,'0',true);SELECT save_competition_answer('${b}','${id}',0,'0',true);SELECT finish_competition('${a}','${id}');UPDATE competition_rooms SET ends_at=now()-interval '1 second' WHERE id='${id}';SELECT finish_competition('${a}','${id}');`,
    );
    expect(await scalar(`SELECT status FROM competition_rooms WHERE id='${id}'`)).toBe("finished");
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${a}'`)).toBe(beforeA + 2);
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${b}'`)).toBe(beforeB + 2);
    const empty = await room();
    await db.exec(
      `SELECT join_competition_room('${b}','CODE${code}');UPDATE competition_rooms SET status='active',starts_at=now()-interval '601 seconds',ends_at=now()-interval '1 second' WHERE id='${empty}';SELECT finish_competition('${a}','${empty}')`,
    );
    expect(
      await scalar(
        `SELECT sum(credits_awarded)::integer FROM competition_players WHERE room_id='${empty}'`,
      ),
    ).toBe(0);
  });
  it("caps daily awards and prevents repeated claims", async () => {
    await admin();
    await db.exec(
      `SELECT award_practice_credits('${b}','test-award-0001',300);SELECT award_practice_credits('${b}','test-award-0002',300);SELECT award_practice_credits('${b}','test-award-0002',300)`,
    );
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${b}'`)).toBe(100);
  });
  it("keeps rank after spending, protects reward contents, and redeems once", async () => {
    await admin();
    await db.exec(`UPDATE profiles SET credits=6000 WHERE id='${a}'`);
    const lifetime = await scalar(`SELECT lifetime_credits FROM profiles WHERE id='${a}'`);
    await user(a);
    await expect(db.exec("SELECT content FROM credit_rewards")).rejects.toThrow();
    await expect(db.exec(`SELECT open_credit_reward('grammar-rescue')`)).rejects.toThrow();
    expect(await scalar(`SELECT redeem_credit_reward('grammar-rescue')`)).toBe(5000);
    expect(await scalar(`SELECT redeem_credit_reward('grammar-rescue')`)).toBe(5000);
    expect(await scalar(`SELECT lifetime_credits FROM profiles WHERE id='${a}'`)).toBe(lifetime);
    expect(await scalar(`SELECT open_credit_reward('grammar-rescue')`)).toContain("Grammar");
    await expect(db.exec(`SELECT equip_credit_frame('champion-frame')`)).rejects.toThrow();
    await scalar(`SELECT redeem_credit_reward('champion-frame')`);
    await db.exec(`SELECT equip_credit_frame('champion-frame')`);
    expect(await scalar(`SELECT profile_frame FROM profiles WHERE id='${a}'`)).toBe(
      "champion-frame",
    );
    await user(b);
    await expect(db.exec(`SELECT open_credit_reward('grammar-rescue')`)).rejects.toThrow();
    await expect(db.exec(`SELECT redeem_credit_reward('grammar-rescue')`)).rejects.toThrow();
    const board = await db.query<{ id: string }>("SELECT * FROM student_credit_leaderboard()");
    expect(board.rows[0]?.id).toBe(a);
    expect(board.rows.some((row) => row.id === t)).toBe(false);
  });
  it("caps old friend-duel rewards and includes them in the shared daily budget", async () => {
    await admin();
    const c = "00000000-0000-4000-8000-000000000004";
    const d = "00000000-0000-4000-8000-000000000005";
    await db.exec(
      `INSERT INTO auth.users VALUES('${c}','c@example.test','{"account_type":"student"}'),('${d}','d@example.test','{"account_type":"student"}');SELECT award_practice_credits('${c}','initial-budget',98);`,
    );
    const id = await scalar(
      `INSERT INTO challenges(test_id,creator_id,creator_score,creator_seconds,reward) VALUES(1,'${c}',5,60,50) RETURNING id`,
    );
    await db.exec(`SELECT complete_challenge('${id}','${d}','Friend',1,60)`);
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${c}'`)).toBe(100);
    expect(await scalar(`SELECT points FROM practice_awards WHERE attempt_id='duel:${id}'`)).toBe(
      2,
    );
    await expect(
      db.exec(`SELECT complete_challenge('${id}','${d}','Friend',1,60)`),
    ).rejects.toThrow("already finished");
    const zero = await scalar(
      `INSERT INTO challenges(test_id,creator_id,creator_score,creator_seconds) VALUES(1,'${c}',0,60) RETURNING id`,
    );
    await db.exec(`SELECT complete_challenge('${zero}','${d}','Friend',0,60)`);
    expect(await scalar(`SELECT credits FROM profiles WHERE id='${d}'`)).toBe(0);
  });
});

describe("Student login streak", () => {
  const learner = "00000000-0000-4000-8000-000000000021";
  const daysAgo = (days: number) =>
    `(clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date - ${days}`;
  async function checkIn() {
    return (await db.query("SELECT * FROM public.check_in_student()")).rows[0];
  }

  it("awards once per Cairo day and blocks direct writes and teacher claims", async () => {
    await admin();
    await db.exec(
      `INSERT INTO auth.users VALUES('${learner}','streak@example.test','{"account_type":"student"}');`,
    );
    await user(learner);
    expect(await checkIn()).toEqual({ streak_days: 1, credits_awarded: 5, new_check_in: true });
    expect(await checkIn()).toEqual({ streak_days: 1, credits_awarded: 5, new_check_in: false });
    await expect(db.exec("SELECT * FROM public.student_check_ins")).rejects.toThrow();
    await user(t);
    await expect(checkIn()).rejects.toThrow("Student accounts only");
    await admin();
    await db.exec("SET ROLE anon");
    await expect(checkIn()).rejects.toThrow();
    await admin();
    expect(await scalar(`SELECT lifetime_credits FROM public.profiles WHERE id='${learner}'`)).toBe(
      5,
    );
  });

  it.each([
    [6, 1, 7, 15],
    [29, 1, 30, 30],
    [209, 1, 210, 40],
    [11, 2, 1, 5],
  ])(
    "counts streak %i from %i day(s) ago as %i days and %i credits",
    async (previous, gap, days, reward) => {
      await admin();
      await db.exec(`DELETE FROM public.student_check_ins WHERE user_id='${learner}';
        INSERT INTO public.student_check_ins VALUES('${learner}',${daysAgo(gap)},${previous},5);`);
      const before = Number(
        await scalar(`SELECT credits FROM public.profiles WHERE id='${learner}'`),
      );
      await user(learner);
      expect(await checkIn()).toEqual({
        streak_days: days,
        credits_awarded: reward,
        new_check_in: true,
      });
      await admin();
      expect(await scalar(`SELECT credits FROM public.profiles WHERE id='${learner}'`)).toBe(
        before + reward,
      );
    },
  );
});
