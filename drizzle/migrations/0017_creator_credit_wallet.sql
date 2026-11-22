ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS creator_mode boolean NOT NULL DEFAULT false;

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
    'boost', CASE WHEN profile.store_boost_until > pg_catalog.clock_timestamp() THEN profile.store_boost ELSE 1 END,
    'boostUntil', profile.store_boost_until, 'resetsAt', ((today + 1)::timestamp AT TIME ZONE 'Africa/Cairo'),
    'spin', spin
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
BEGIN
  IF student IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles WHERE user_id = student AND account_type = 'student'
  ) THEN RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501'; END IF;
  IF _request_id IS NULL THEN RAISE EXCEPTION 'Request ID required'; END IF;
  CASE _kind
    WHEN 'common' THEN price := 250; limits := ARRAY[7000,9400,9900,9990,10000];
    WHEN 'rare' THEN price := 500; limits := ARRAY[4800,8400,9700,9975,10000];
    WHEN 'epic' THEN price := 1000; limits := ARRAY[2500,6500,9100,9850,10000];
    WHEN 'master' THEN price := 2500; limits := ARRAY[1000,3500,7800,9500,10000];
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
      'rolledReward', receipt.rolled_reward, 'tier', receipt.tier, 'status', public.credit_store_status());
  END IF;

  SELECT * INTO STRICT profile FROM public.profiles WHERE id = student FOR UPDATE;
  IF NOT profile.creator_mode AND profile.credits < price THEN RAISE EXCEPTION 'Not enough credits'; END IF;
  IF _kind <> 'wheel' THEN
    roll := floor(random() * 10000)::integer;
    WHILE roll >= limits[tier + 1] LOOP tier := tier + 1; END LOOP;
  END IF;
  prize_pool := CASE tier
    WHEN 0 THEN ARRAY['avatar','credit10','credit20']
    WHEN 1 THEN ARRAY['credit50','color','pro5']
    WHEN 2 THEN ARRAY['credit100','credit200','pro10']
    WHEN 3 THEN ARRAY['boost2','credit300','rank','pro25']
    WHEN 4 THEN ARRAY['credit500','pro50','boost3','boost4']
  END;
  drawn := prize_pool[1 + floor(random() * cardinality(prize_pool))::integer];
  prize := drawn;
  IF (drawn = 'avatar' AND profile.store_avatar_upgrade) THEN prize := 'credit10'; END IF;
  IF (drawn = 'color' AND profile.store_avatar_color_unlocked) THEN prize := 'credit50'; END IF;
  IF (drawn = 'rank' AND profile.store_rank_upgrade) THEN prize := 'credit300'; END IF;
  IF prize LIKE 'pro%' THEN
    discount := substring(prize FROM 4)::integer;
    IF greatest(profile.store_pro_discount, CASE WHEN profile.lifetime_credits >= 10000 THEN 50 ELSE 0 END) >= discount THEN
      discount := 0;
      prize := (ARRAY['credit10','credit50','credit100','credit300','credit500'])[tier + 1];
    END IF;
  END IF;
  IF prize LIKE 'credit%' THEN credit_gain := substring(prize FROM 7)::integer; END IF;
  IF prize LIKE 'boost%' THEN
    multiplier := substring(prize FROM 6)::integer;
    IF profile.store_boost_until > pg_catalog.clock_timestamp() AND profile.store_boost > multiplier THEN
      multiplier := 1;
      prize := (ARRAY['credit10','credit50','credit100','credit300','credit500'])[tier + 1];
      credit_gain := substring(prize FROM 7)::integer;
    END IF;
  END IF;

  IF profile.creator_mode THEN
    price := 0;
    credit_gain := 0;
  END IF;

  INSERT INTO public.credit_store_draws (user_id, request_id, kind, wheel_day, cost, tier, reward, rolled_reward)
    VALUES (student, _request_id, _kind, CASE WHEN _kind = 'wheel' THEN today END, price, tier, prize, drawn);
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
    'tier', tier, 'status', public.credit_store_status());
END;
$$;

CREATE OR REPLACE FUNCTION public.redeem_credit_reward(_key text) RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE reward public.credit_rewards;balance integer; creator boolean; BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=auth.uid() AND account_type='student') THEN RAISE EXCEPTION 'Student account required';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(auth.uid()::text,1));
 SELECT credits, creator_mode INTO balance, creator FROM public.profiles WHERE id=auth.uid() FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found';END IF;
 SELECT * INTO reward FROM public.credit_rewards WHERE key=_key;
 IF NOT FOUND THEN RAISE EXCEPTION 'Reward not found';END IF;
 IF EXISTS(SELECT 1 FROM public.reward_redemptions WHERE user_id=auth.uid() AND reward_key=_key) THEN RETURN balance;END IF;
 IF NOT creator AND balance<reward.cost THEN RAISE EXCEPTION 'Not enough credits';END IF;
 INSERT INTO public.reward_redemptions(user_id,reward_key,cost) VALUES(auth.uid(),_key,CASE WHEN creator THEN 0 ELSE reward.cost END);
 IF NOT creator THEN
   UPDATE public.profiles SET credits=credits-reward.cost,updated_at=now() WHERE id=auth.uid() RETURNING credits INTO balance;
 END IF;
 RETURN balance;
END $$;

CREATE OR REPLACE FUNCTION public.student_credit_leaderboard_with_creator()
RETURNS TABLE(id uuid, display_name text, country text, lifetime_credits integer, credits integer,
  profile_frame text, store_rank_upgrade boolean, store_avatar_upgrade boolean,
  store_avatar_color_unlocked boolean, store_avatar_color text, creator_mode boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  WITH students AS (
    SELECT p.id, p.display_name, p.country, p.lifetime_credits, p.credits, p.profile_frame,
      p.store_rank_upgrade, p.store_avatar_upgrade, p.store_avatar_color_unlocked,
      p.store_avatar_color, p.creator_mode, p.created_at
    FROM public.profiles p JOIN public.account_roles r ON r.user_id = p.id
    WHERE r.account_type = 'student'
  ), entries AS (
    SELECT * FROM students WHERE creator_mode
    UNION ALL
    (SELECT * FROM students WHERE NOT creator_mode
      ORDER BY lifetime_credits DESC, created_at ASC, id LIMIT 100)
  )
  SELECT id, display_name, country, lifetime_credits, credits, profile_frame, store_rank_upgrade,
    store_avatar_upgrade, store_avatar_color_unlocked, store_avatar_color, creator_mode
  FROM entries ORDER BY creator_mode DESC, lifetime_credits DESC, created_at ASC, id;
$$;

REVOKE ALL ON FUNCTION public.student_credit_leaderboard_with_creator() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.student_credit_leaderboard_with_creator() TO authenticated;
NOTIFY pgrst, 'reload schema';
