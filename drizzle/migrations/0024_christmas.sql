-- Also raises the Winter crate to 4,750 credits (owner's decision, 8 December 2026).
-- Christmas: a Christmas daily wheel with better prizes, a 6,000-credit Christmas crate with the
-- best odds (each student's first one is free) and a daily Christmas question. All three run until
-- the end of 26 December 2026 (Cairo time) and are checked here on the server. The answer keys of
-- the daily questions live only in this file; the site shows the questions without them.
BEGIN;

CREATE OR REPLACE FUNCTION public.christmas_open()
RETURNS boolean LANGUAGE sql STABLE SET search_path = ''
AS $$
  SELECT pg_catalog.clock_timestamp() >= '2026-12-06 00:00:00+02'::timestamptz
    AND pg_catalog.clock_timestamp() < '2026-12-27 00:00:00+02'::timestamptz;
$$;
REVOKE ALL ON FUNCTION public.christmas_open() FROM PUBLIC, anon, authenticated;

-- The Christmas frame is won from the Christmas crate or wheel; its price only keeps it out of the
-- fixed-price store.
INSERT INTO public.credit_rewards (key, name, cost, description, kind, content)
  VALUES ('christmas-frame', 'Christmas frame', 1000000,
    'A festive leaderboard frame from the Christmas crate or wheel.', 'frame', 'christmas')
  ON CONFLICT (key) DO NOTHING;

ALTER TABLE public.credit_store_draws
  DROP CONSTRAINT IF EXISTS credit_store_draws_kind_check,
  ADD CONSTRAINT credit_store_draws_kind_check
    CHECK (kind IN ('common','rare','epic','legendary','master','winter','christmas','wheel'));

-- The daily wheel switches to Christmas prizes while Christmas is open.
CREATE OR REPLACE FUNCTION public.daily_wheel_prizes()
RETURNS TABLE (slot integer, reward text, weight integer, tier integer)
LANGUAGE sql STABLE SET search_path = ''
AS $$
  SELECT p.* FROM (VALUES (1, 'avatar', 1800, 0),
         (2, 'credit10', 3000, 0),
         (3, 'credit20', 2200, 0),
         (4, 'credit50', 1300, 1),
         (5, 'credit100', 700, 2),
         (6, 'color', 300, 1),
         (7, 'credit200', 250, 2),
         (8, 'boost2', 250, 3),
         (9, 'pro5', 150, 1),
         (10, 'pro10', 40, 2),
         (11, 'pro25', 10, 3)) AS p(slot, reward, weight, tier)
  WHERE NOT public.christmas_open()
  UNION ALL
  SELECT c.* FROM (VALUES (1, 'credit20', 1000, 0),
         (2, 'avatar', 600, 0),
         (3, 'credit50', 1500, 1),
         (4, 'pro5', 900, 1),
         (5, 'color', 400, 1),
         (6, 'credit100', 1400, 2),
         (7, 'pro10', 800, 2),
         (8, 'credit200', 1000, 2),
         (9, 'boost2', 600, 3),
         (10, 'credit300', 450, 3),
         (11, 'pro25', 400, 3),
         (12, 'rank', 250, 3),
         (13, 'credit500', 300, 4),
         (14, 'boost3', 150, 4),
         (15, 'pro50', 100, 4),
         (16, 'xmasframe', 150, 5)) AS c(slot, reward, weight, tier)
  WHERE public.christmas_open()
  ORDER BY 1;
$$;
REVOKE ALL ON FUNCTION public.daily_wheel_prizes() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.credit_store_status()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  student uuid := auth.uid();
  profile public.profiles%ROWTYPE;
  spin jsonb;
  today date := (pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date;
BEGIN
  IF student IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles WHERE user_id = student AND account_type = 'student'
  ) THEN RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501'; END IF;

  SELECT * INTO STRICT profile FROM public.profiles WHERE id = student;
  SELECT jsonb_build_object('kind', kind, 'reward', reward, 'rolledReward', rolled_reward, 'tier', tier)
    INTO spin FROM public.credit_store_draws WHERE user_id = student AND wheel_day = today;

  RETURN jsonb_build_object(
    'balance', profile.credits, 'creatorMode', profile.creator_mode, 'avatar', profile.store_avatar_upgrade,
    'colorUnlocked', profile.store_avatar_color_unlocked, 'color', profile.store_avatar_color,
    'discount', profile.store_pro_discount, 'rankUpgrade', profile.store_rank_upgrade,
    'effectiveDiscount', greatest(profile.store_pro_discount, CASE WHEN profile.lifetime_credits >= 10000 THEN 50 ELSE 0 END),
    'boost', CASE WHEN profile.store_boost_until > pg_catalog.clock_timestamp() THEN profile.store_boost ELSE 1 END,
    'boostUntil', profile.store_boost_until, 'resetsAt', ((today + 1)::timestamp AT TIME ZONE 'Africa/Cairo'),
    'wheelRewards', (
      SELECT jsonb_agg(jsonb_build_object('reward', p.reward, 'weight', p.weight) ORDER BY p.slot)
      FROM public.daily_wheel_prizes() p
    ),
    'spin', spin,
    'christmasOpen', public.christmas_open(),
    'christmasFree', public.christmas_open() AND NOT EXISTS (
      SELECT 1 FROM public.credit_store_draws WHERE user_id = student AND kind = 'christmas'
    ),
    'christmasFrame', EXISTS (
      SELECT 1 FROM public.reward_redemptions WHERE user_id = student AND reward_key = 'christmas-frame'
    ),
    'savedRewards', coalesce((
      SELECT jsonb_agg(public.credit_store_duplicate(d) ORDER BY d.created_at DESC, d.request_id)
      FROM public.credit_store_draws d
      WHERE d.user_id = student AND d.duplicate_state IN ('available','saved')
    ), '[]'::jsonb)
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.draw_credit_store(_kind text, _request_id uuid)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  student uuid := auth.uid();
  profile public.profiles%ROWTYPE;
  receipt public.credit_store_draws%ROWTYPE;
  today date;
  price integer;
  limits integer[];
  roll integer;
  tier integer := 0;
  prize_pool text[];
  drawn text;
  prize text;
  credit_gain integer := 0;
  discount integer := 0;
  multiplier integer := 1;
  duplicate boolean := false;
BEGIN
  IF student IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles WHERE user_id = student AND account_type = 'student'
  ) THEN RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501'; END IF;
  IF _request_id IS NULL THEN RAISE EXCEPTION 'Request ID required'; END IF;
  CASE _kind
    WHEN 'common' THEN price := 250; limits := ARRAY[7000,9400,9900,9990,10000];
    WHEN 'rare' THEN price := 500; limits := ARRAY[4800,8400,9700,9975,10000];
    WHEN 'epic' THEN price := 1000; limits := ARRAY[2500,6500,9100,9850,10000];
    WHEN 'legendary' THEN price := 2000; limits := ARRAY[1800,5000,8600,9740,10000];
    WHEN 'master' THEN price := 3000; limits := ARRAY[1000,3500,7800,9500,10000];
    WHEN 'winter' THEN
      IF pg_catalog.clock_timestamp() < '2026-12-06 00:00:00+02'::timestamptz
        OR pg_catalog.clock_timestamp() >= '2026-12-27 00:00:00+02'::timestamptz THEN
        RAISE EXCEPTION 'The Winter crate is not available';
      END IF;
      price := 4750; limits := ARRAY[600,3000,7000,9300,10000];
    WHEN 'christmas' THEN
      IF NOT public.christmas_open() THEN
        RAISE EXCEPTION 'The Christmas crate is not available';
      END IF;
      -- No Basic prizes; tier 5 holds the Christmas-only prizes.
      price := 6000; limits := ARRAY[0,1000,4800,8000,9400,10000];
    WHEN 'wheel' THEN price := 0;
    ELSE RAISE EXCEPTION 'Unknown crate';
  END CASE;
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(student::text, 1));
  today := (pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date;
  SELECT * INTO receipt FROM public.credit_store_draws
    WHERE user_id = student AND (request_id = _request_id OR (_kind = 'wheel' AND wheel_day = today))
    ORDER BY (request_id = _request_id) DESC LIMIT 1;
  IF FOUND THEN
    IF receipt.kind <> _kind THEN RAISE EXCEPTION 'Request ID already used'; END IF;
    RETURN jsonb_build_object('kind', receipt.kind, 'reward', receipt.reward,
      'rolledReward', receipt.rolled_reward, 'tier', receipt.tier,
      'duplicate', public.credit_store_duplicate(receipt), 'status', public.credit_store_status());
  END IF;
  -- Every student's first Christmas crate is free (checked under the lock above).
  IF _kind = 'christmas' AND NOT EXISTS (
    SELECT 1 FROM public.credit_store_draws WHERE user_id = student AND kind = 'christmas'
  ) THEN price := 0; END IF;

  SELECT * INTO STRICT profile FROM public.profiles WHERE id = student FOR UPDATE;
  IF NOT profile.creator_mode AND profile.credits < price THEN RAISE EXCEPTION 'Not enough credits'; END IF;
  roll := floor(random() * 10000)::integer;
  IF _kind = 'wheel' THEN
    SELECT p.reward, p.tier INTO STRICT drawn, tier
    FROM (
      SELECT rewards.*, sum(rewards.weight) OVER (ORDER BY rewards.slot) AS ceiling
      FROM public.daily_wheel_prizes() rewards
    ) p
    WHERE roll < p.ceiling ORDER BY p.slot LIMIT 1;
  ELSE
    WHILE roll >= limits[tier + 1] LOOP tier := tier + 1; END LOOP;
    prize_pool := CASE tier
    WHEN 0 THEN ARRAY['avatar','credit10','credit20']
    WHEN 1 THEN ARRAY['credit50','color','pro5']
    WHEN 2 THEN ARRAY['credit100','credit200','pro10']
    WHEN 3 THEN ARRAY['boost2','credit300','rank','pro25']
    WHEN 4 THEN ARRAY['credit500','pro50','boost3','boost4']
    WHEN 5 THEN ARRAY['xmasframe','credit1000']
  END;
  drawn := prize_pool[1 + floor(random() * cardinality(prize_pool))::integer];
  END IF;
  prize := drawn;
  IF (drawn = 'avatar' AND profile.store_avatar_upgrade) THEN prize := 'credit10'; END IF;
  IF (drawn = 'color' AND profile.store_avatar_color_unlocked) THEN prize := 'credit50'; END IF;
  IF (drawn = 'rank' AND profile.store_rank_upgrade) THEN prize := 'credit300'; END IF;
  IF drawn = 'xmasframe' AND EXISTS (
    SELECT 1 FROM public.reward_redemptions WHERE user_id = student AND reward_key = 'christmas-frame'
  ) THEN prize := 'credit1000'; END IF;
  IF prize LIKE 'pro%' THEN
    discount := substring(prize FROM 4)::integer;
    IF greatest(profile.store_pro_discount, CASE WHEN profile.lifetime_credits >= 10000 THEN 50 ELSE 0 END) >= discount THEN
      discount := 0;
      duplicate := true;
    END IF;
  END IF;
  IF prize LIKE 'credit%' THEN credit_gain := substring(prize FROM 7)::integer; END IF;
  IF prize LIKE 'boost%' THEN
    multiplier := substring(prize FROM 6)::integer;
    IF profile.store_boost_until > pg_catalog.clock_timestamp() AND profile.store_boost >= multiplier THEN
      multiplier := 1;
      duplicate := true;
    END IF;
  END IF;

  IF profile.creator_mode THEN
    price := 0;
    credit_gain := 0;
  END IF;

  INSERT INTO public.credit_store_draws (user_id, request_id, kind, wheel_day, cost, tier, reward, rolled_reward, duplicate_state)
    VALUES (student, _request_id, _kind, CASE WHEN _kind = 'wheel' THEN today END, price, tier, prize, drawn,
      CASE WHEN duplicate THEN 'available' END) RETURNING * INTO receipt;
  IF prize = 'xmasframe' THEN
    INSERT INTO public.reward_redemptions (user_id, reward_key, cost)
      VALUES (student, 'christmas-frame', 0) ON CONFLICT DO NOTHING;
  END IF;
  IF price > 0 THEN UPDATE public.profiles SET credits = credits - price WHERE id = student; END IF;
  UPDATE public.profiles SET
    credits = credits + credit_gain,
    store_avatar_upgrade = store_avatar_upgrade OR prize = 'avatar',
    store_avatar_color_unlocked = store_avatar_color_unlocked OR prize = 'color',
    store_pro_discount = greatest(store_pro_discount, discount),
    store_rank_upgrade = store_rank_upgrade OR prize = 'rank',
    store_boost = CASE WHEN multiplier > 1 THEN multiplier ELSE store_boost END,
    store_boost_until = CASE WHEN multiplier > 1 THEN pg_catalog.clock_timestamp() + interval '24 hours' ELSE store_boost_until END,
    profile_frame = CASE WHEN prize = 'xmasframe' THEN coalesce(profile_frame, 'christmas-frame') ELSE profile_frame END,
    updated_at = pg_catalog.now() WHERE id = student;

  RETURN jsonb_build_object('kind', _kind, 'reward', prize, 'rolledReward', drawn,
    'tier', tier, 'duplicate', public.credit_store_duplicate(receipt), 'status', public.credit_store_status());
END;
$$;

-- Daily Christmas question: one try per student per Cairo day, credits for a correct answer.
CREATE TABLE public.christmas_question_answers (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  day date NOT NULL,
  choice integer NOT NULL CHECK (choice BETWEEN 0 AND 3),
  correct boolean NOT NULL,
  credits integer NOT NULL,
  answered_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, day)
);
ALTER TABLE public.christmas_question_answers ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.christmas_question_answers TO authenticated;
GRANT ALL ON public.christmas_question_answers TO service_role;
CREATE POLICY "Students read own Christmas answers" ON public.christmas_question_answers
  FOR SELECT TO authenticated USING (user_id = auth.uid());

-- Answer keys (0 = A) by Cairo date. Keep in step with src/lib/christmas.ts.
CREATE OR REPLACE FUNCTION public.christmas_question_key(_day date)
RETURNS integer LANGUAGE sql IMMUTABLE SET search_path = ''
AS $$
  SELECT k.answer FROM (VALUES
    ('2026-12-08'::date, 1), ('2026-12-09'::date, 0), ('2026-12-10'::date, 2),
    ('2026-12-11'::date, 2), ('2026-12-12'::date, 1), ('2026-12-13'::date, 2),
    ('2026-12-14'::date, 0), ('2026-12-15'::date, 0), ('2026-12-16'::date, 3),
    ('2026-12-17'::date, 1), ('2026-12-18'::date, 2), ('2026-12-19'::date, 1),
    ('2026-12-20'::date, 0), ('2026-12-21'::date, 1), ('2026-12-22'::date, 3),
    ('2026-12-23'::date, 0), ('2026-12-24'::date, 3), ('2026-12-25'::date, 2),
    ('2026-12-26'::date, 3)
  ) AS k(day, answer) WHERE k.day = _day;
$$;
REVOKE ALL ON FUNCTION public.christmas_question_key(date) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.christmas_question_result(_answer public.christmas_question_answers)
RETURNS jsonb LANGUAGE sql STABLE SET search_path = ''
AS $$
  SELECT jsonb_build_object('day', _answer.day, 'choice', _answer.choice, 'correct', _answer.correct,
    'answer', public.christmas_question_key(_answer.day), 'credits', _answer.credits);
$$;
REVOKE ALL ON FUNCTION public.christmas_question_result(public.christmas_question_answers) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.christmas_question_status()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  student uuid := auth.uid();
  today date := (pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date;
  answer public.christmas_question_answers%ROWTYPE;
BEGIN
  IF student IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles WHERE user_id = student AND account_type = 'student'
  ) THEN RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501'; END IF;
  SELECT * INTO answer FROM public.christmas_question_answers WHERE user_id = student AND day = today;
  RETURN jsonb_build_object(
    'open', public.christmas_open() AND public.christmas_question_key(today) IS NOT NULL,
    'day', today,
    'resetsAt', ((today + 1)::timestamp AT TIME ZONE 'Africa/Cairo'),
    'result', CASE WHEN FOUND THEN public.christmas_question_result(answer) END
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.answer_christmas_question(_choice integer)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  student uuid := auth.uid();
  today date := (pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date;
  key integer;
  answer public.christmas_question_answers%ROWTYPE;
  gain integer := 0;
BEGIN
  IF student IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles WHERE user_id = student AND account_type = 'student'
  ) THEN RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501'; END IF;
  key := public.christmas_question_key(today);
  IF NOT public.christmas_open() OR key IS NULL THEN
    RAISE EXCEPTION 'There is no Christmas question today';
  END IF;
  IF _choice IS NULL OR _choice NOT BETWEEN 0 AND 3 THEN RAISE EXCEPTION 'Choose A, B, C or D'; END IF;
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(student::text, 1));
  SELECT * INTO answer FROM public.christmas_question_answers WHERE user_id = student AND day = today;
  IF FOUND THEN RETURN public.christmas_question_result(answer); END IF;
  IF _choice = key AND NOT (SELECT creator_mode FROM public.profiles WHERE id = student) THEN
    gain := 100;
  END IF;
  INSERT INTO public.christmas_question_answers (user_id, day, choice, correct, credits)
    VALUES (student, today, _choice, _choice = key, gain) RETURNING * INTO answer;
  IF gain > 0 THEN
    UPDATE public.profiles SET credits = credits + gain, updated_at = pg_catalog.now() WHERE id = student;
  END IF;
  RETURN public.christmas_question_result(answer);
END;
$$;

REVOKE ALL ON FUNCTION public.christmas_question_status(), public.answer_christmas_question(integer)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.christmas_question_status(), public.answer_christmas_question(integer)
  TO authenticated;

NOTIFY pgrst, 'reload schema';

COMMIT;
