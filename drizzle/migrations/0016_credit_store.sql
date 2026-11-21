ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS store_avatar_upgrade boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS store_avatar_color_unlocked boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS store_avatar_color text NOT NULL DEFAULT 'mint',
  ADD COLUMN IF NOT EXISTS store_pro_discount integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS store_rank_upgrade boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS store_boost integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS store_boost_until timestamptz;

CREATE TABLE IF NOT EXISTS public.credit_store_draws (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  request_id uuid NOT NULL,
  kind text NOT NULL CHECK (kind IN ('common','rare','epic','master','wheel')),
  wheel_day date,
  cost integer NOT NULL CHECK (cost >= 0),
  tier integer NOT NULL CHECK (tier BETWEEN 0 AND 4),
  reward text NOT NULL,
  rolled_reward text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, request_id),
  UNIQUE (user_id, wheel_day),
  CHECK ((kind = 'wheel') = (wheel_day IS NOT NULL))
);
ALTER TABLE public.credit_store_draws ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.credit_store_draws FROM PUBLIC, anon, authenticated;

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
    'balance', profile.credits, 'avatar', profile.store_avatar_upgrade,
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
  IF profile.credits < price THEN RAISE EXCEPTION 'Not enough credits'; END IF;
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

CREATE OR REPLACE FUNCTION public.set_credit_store_avatar_color(_color text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  IF _color IS NULL OR _color NOT IN ('mint','lavender','amber','rose','blue') THEN
    RAISE EXCEPTION 'Choose an available avatar color';
  END IF;
  UPDATE public.profiles SET store_avatar_color = _color
    WHERE id = auth.uid() AND store_avatar_color_unlocked;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unlock custom avatar colors first'; END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.credit_store_status(), public.draw_credit_store(text,uuid),
  public.set_credit_store_avatar_color(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.credit_store_status(), public.draw_credit_store(text,uuid),
  public.set_credit_store_avatar_color(text) TO authenticated;

CREATE OR REPLACE FUNCTION public.award_practice_credits(_user_id uuid, _attempt_id text, _points integer)
RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  current_credits integer;
  awarded_today integer;
  allowed_points integer;
  multiplier integer := 1;
BEGIN
  IF _points < 0 OR _points > 300 THEN RAISE EXCEPTION 'Invalid award'; END IF;
  IF length(_attempt_id) < 8 OR length(_attempt_id) > 120 THEN RAISE EXCEPTION 'Invalid attempt id'; END IF;
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(_user_id::text, 1));
  IF _attempt_id !~ '^(tournament:|arena-bonus:|duel:|legacy-)' THEN
    SELECT store_boost INTO multiplier FROM public.profiles
      WHERE id = _user_id AND store_boost_until > pg_catalog.clock_timestamp();
  END IF;
  SELECT coalesce(sum(points), 0) INTO awarded_today FROM public.practice_awards
    WHERE user_id = _user_id AND created_at >= pg_catalog.now() - interval '24 hours';
  allowed_points := greatest(0, least(_points * coalesce(multiplier, 1), 100 - awarded_today));
  INSERT INTO public.practice_awards (user_id, attempt_id, points)
    VALUES (_user_id, _attempt_id, allowed_points) ON CONFLICT (user_id, attempt_id) DO NOTHING;
  IF FOUND AND allowed_points > 0 THEN
    UPDATE public.profiles SET credits = credits + allowed_points, updated_at = pg_catalog.now()
      WHERE id = _user_id;
  END IF;
  SELECT credits INTO current_credits FROM public.profiles WHERE id = _user_id;
  RETURN coalesce(current_credits, 0);
END;
$$;
CREATE OR REPLACE FUNCTION public.student_credit_store_leaderboard()
RETURNS TABLE(id uuid, display_name text, country text, lifetime_credits integer, credits integer,
  profile_frame text, store_rank_upgrade boolean, store_avatar_upgrade boolean,
  store_avatar_color_unlocked boolean, store_avatar_color text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT p.id, p.display_name, p.country, p.lifetime_credits, p.credits, p.profile_frame,
    p.store_rank_upgrade, p.store_avatar_upgrade, p.store_avatar_color_unlocked, p.store_avatar_color
  FROM public.profiles p JOIN public.account_roles r ON r.user_id = p.id
  WHERE r.account_type = 'student'
  ORDER BY p.lifetime_credits DESC, p.created_at ASC, p.id LIMIT 100;
$$;
REVOKE ALL ON FUNCTION public.student_credit_store_leaderboard() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.student_credit_store_leaderboard() TO authenticated;

NOTIFY pgrst, 'reload schema';
