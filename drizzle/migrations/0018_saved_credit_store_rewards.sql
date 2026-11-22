ALTER TABLE public.credit_store_draws ADD COLUMN IF NOT EXISTS duplicate_state text
  CHECK (duplicate_state IS NULL OR (duplicate_state IN ('available','saved','traded','used')
    AND reward IN ('pro5','pro10','pro25','pro50','boost2','boost3','boost4')));

CREATE INDEX IF NOT EXISTS credit_store_saved_rewards ON public.credit_store_draws (user_id, created_at DESC)
  WHERE duplicate_state IN ('available','saved');

CREATE OR REPLACE FUNCTION public.credit_store_duplicate(draw public.credit_store_draws)
RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT CASE WHEN draw.duplicate_state IN ('available','saved') THEN jsonb_build_object(
    'id', draw.request_id, 'reward', draw.reward, 'tier', draw.tier,
    'tradeCredits', (ARRAY[0,50,100,300,500])[draw.tier + 1]
  ) END;
$$;
REVOKE ALL ON FUNCTION public.credit_store_duplicate(public.credit_store_draws) FROM PUBLIC, anon, authenticated;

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
      'rolledReward', receipt.rolled_reward, 'tier', receipt.tier,
      'duplicate', public.credit_store_duplicate(receipt), 'status', public.credit_store_status());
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

CREATE OR REPLACE FUNCTION public.resolve_credit_store_duplicate(_request_id uuid, _action text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  student uuid := auth.uid();
  profile public.profiles%ROWTYPE;
  receipt public.credit_store_draws%ROWTYPE;
  value integer;
BEGIN
  IF student IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles WHERE user_id = student AND account_type = 'student'
  ) THEN RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501'; END IF;
  IF _action IS NULL OR _action NOT IN ('save','trade','use') THEN RAISE EXCEPTION 'Unknown reward action'; END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(student::text, 1));
  SELECT * INTO receipt FROM public.credit_store_draws WHERE user_id = student AND request_id = _request_id;
  IF NOT FOUND OR receipt.duplicate_state IS NULL THEN RAISE EXCEPTION 'Saved reward not found'; END IF;
  IF receipt.duplicate_state IN ('traded','used') THEN RETURN public.credit_store_status(); END IF;

  SELECT * INTO STRICT profile FROM public.profiles WHERE id = student FOR UPDATE;
  IF _action = 'trade' THEN
    IF NOT profile.creator_mode THEN
      value := (public.credit_store_duplicate(receipt)->>'tradeCredits')::integer;
      UPDATE public.profiles SET credits = credits + value, updated_at = pg_catalog.now() WHERE id = student;
    END IF;
  ELSIF _action = 'use' THEN
    IF receipt.reward LIKE 'boost%' THEN
      IF profile.store_boost_until > pg_catalog.clock_timestamp() THEN
        RAISE EXCEPTION 'Wait until your active boost ends before using another.';
      END IF;
      value := substring(receipt.reward FROM 6)::integer;
      UPDATE public.profiles SET store_boost = value,
        store_boost_until = pg_catalog.clock_timestamp() + interval '24 hours', updated_at = pg_catalog.now()
        WHERE id = student;
    ELSE
      value := substring(receipt.reward FROM 4)::integer;
      IF greatest(profile.store_pro_discount, CASE WHEN profile.lifetime_credits >= 10000 THEN 50 ELSE 0 END) >= value THEN
        RAISE EXCEPTION 'You already have this discount or a better one.';
      END IF;
      UPDATE public.profiles SET store_pro_discount = value, updated_at = pg_catalog.now() WHERE id = student;
    END IF;
  END IF;

  UPDATE public.credit_store_draws SET duplicate_state = CASE _action
    WHEN 'save' THEN 'saved' WHEN 'trade' THEN 'traded' ELSE 'used' END
    WHERE user_id = student AND request_id = _request_id;
  RETURN public.credit_store_status();
END;
$$;
REVOKE ALL ON FUNCTION public.resolve_credit_store_duplicate(uuid,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.resolve_credit_store_duplicate(uuid,text) TO authenticated;
NOTIFY pgrst, 'reload schema';
