BEGIN;
CREATE OR REPLACE FUNCTION public.daily_wheel_prizes()
RETURNS TABLE (slot integer, reward text, weight integer, tier integer)
LANGUAGE sql IMMUTABLE SET search_path = ''
AS $$
  VALUES (1, 'avatar', 1800, 0),
         (2, 'credit10', 3000, 0),
         (3, 'credit20', 2200, 0),
         (4, 'credit50', 1300, 1),
         (5, 'credit100', 700, 2),
         (6, 'color', 300, 1),
         (7, 'credit200', 250, 2),
         (8, 'boost2', 250, 3),
         (9, 'pro5', 150, 1),
         (10, 'pro10', 40, 2),
         (11, 'pro25', 10, 3);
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
  END;
  drawn := prize_pool[1 + floor(random() * cardinality(prize_pool))::integer];
  END IF;
  prize := drawn;
  IF (drawn = 'avatar' AND profile.store_avatar_upgrade) THEN prize := 'credit10'; END IF;
  IF (drawn = 'color' AND profile.store_avatar_color_unlocked) THEN prize := 'credit50'; END IF;
  IF (drawn = 'rank' AND profile.store_rank_upgrade) THEN prize := 'credit300'; END IF;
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
  IF price > 0 THEN UPDATE public.profiles SET credits = credits - price WHERE id = student; END IF;
  UPDATE public.profiles SET
    credits = credits + credit_gain,
    store_avatar_upgrade = store_avatar_upgrade OR prize = 'avatar',
    store_avatar_color_unlocked = store_avatar_color_unlocked OR prize = 'color',
    store_pro_discount = greatest(store_pro_discount, discount),
    store_rank_upgrade = store_rank_upgrade OR prize = 'rank',
    store_boost = CASE WHEN multiplier > 1 THEN multiplier ELSE store_boost END,
    store_boost_until = CASE WHEN multiplier > 1 THEN pg_catalog.clock_timestamp() + interval '24 hours' ELSE store_boost_until END,
    updated_at = pg_catalog.now() WHERE id = student;

  RETURN jsonb_build_object('kind', _kind, 'reward', prize, 'rolledReward', drawn,
    'tier', tier, 'duplicate', public.credit_store_duplicate(receipt), 'status', public.credit_store_status());
END;
$$;

NOTIFY pgrst, 'reload schema';

COMMIT;
