-- Security hardening and account-backed study progress.

-- Users may edit profile presentation fields, but never their own credit balance.
REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (display_name, avatar_url, country, updated_at) ON public.profiles TO authenticated;
CREATE POLICY "Authenticated can view profiles for leaderboard" ON public.profiles FOR SELECT TO authenticated USING (true);

-- Reward unlocks are derived from credits by trusted server code.
REVOKE INSERT, UPDATE, DELETE ON public.user_rewards FROM authenticated;

CREATE TABLE public.study_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  source text NOT NULL,
  items jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX study_results_user_created_idx ON public.study_results (user_id, created_at DESC);
GRANT SELECT, INSERT ON public.study_results TO authenticated;
GRANT ALL ON public.study_results TO service_role;
ALTER TABLE public.study_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own study results" ON public.study_results FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own study results" ON public.study_results FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.ai_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  feature text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ai_requests_user_created_idx ON public.ai_requests (user_id, created_at DESC);
GRANT ALL ON public.ai_requests TO service_role;
ALTER TABLE public.ai_requests ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.consume_ai_quota(_user_id uuid, _feature text, _hourly_limit integer, _daily_limit integer)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  hourly_count integer;
  daily_count integer;
BEGIN
  IF _hourly_limit < 1 OR _hourly_limit > 100 OR _daily_limit < _hourly_limit OR _daily_limit > 1000 THEN
    RAISE EXCEPTION 'Invalid quota';
  END IF;
  IF length(_feature) < 1 OR length(_feature) > 80 THEN RAISE EXCEPTION 'Invalid feature'; END IF;

  -- Serialize quota checks per user so parallel requests cannot race past the limit.
  PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text, 0));

  SELECT count(*) INTO hourly_count FROM public.ai_requests
    WHERE user_id = _user_id AND created_at >= now() - interval '1 hour';
  SELECT count(*) INTO daily_count FROM public.ai_requests
    WHERE user_id = _user_id AND created_at >= now() - interval '24 hours';

  IF hourly_count >= _hourly_limit OR daily_count >= _daily_limit THEN
    RETURN false;
  END IF;

  INSERT INTO public.ai_requests (user_id, feature) VALUES (_user_id, left(_feature, 80));
  RETURN true;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.consume_ai_quota(uuid, text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota(uuid, text, integer, integer) TO service_role;

CREATE TABLE public.practice_awards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  attempt_id text NOT NULL,
  points integer NOT NULL CHECK (points BETWEEN 0 AND 300),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, attempt_id)
);
GRANT ALL ON public.practice_awards TO service_role;
ALTER TABLE public.practice_awards ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.award_practice_credits(_user_id uuid, _attempt_id text, _points integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_credits integer;
  awarded_today integer;
  allowed_points integer;
BEGIN
  IF _points < 0 OR _points > 300 THEN RAISE EXCEPTION 'Invalid award'; END IF;
  IF length(_attempt_id) < 8 OR length(_attempt_id) > 120 THEN RAISE EXCEPTION 'Invalid attempt id'; END IF;

  -- Serialize awards per user so simultaneous submissions cannot exceed the rolling cap.
  PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text, 1));

  SELECT coalesce(sum(points), 0) INTO awarded_today
  FROM public.practice_awards
  WHERE user_id = _user_id AND created_at >= now() - interval '24 hours';

  allowed_points := greatest(0, least(_points, 500 - awarded_today));

  INSERT INTO public.practice_awards (user_id, attempt_id, points)
  VALUES (_user_id, _attempt_id, allowed_points)
  ON CONFLICT (user_id, attempt_id) DO NOTHING;

  IF FOUND AND allowed_points > 0 THEN
    UPDATE public.profiles SET credits = credits + allowed_points, updated_at = now() WHERE id = _user_id;
  END IF;

  SELECT credits INTO current_credits FROM public.profiles WHERE id = _user_id;
  RETURN coalesce(current_credits, 0);
END;
$$;
REVOKE EXECUTE ON FUNCTION public.award_practice_credits(uuid, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.award_practice_credits(uuid, text, integer) TO service_role;

-- Challenge rows may only be created/completed by trusted server code.
REVOKE INSERT ON public.challenges FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.submit_challenge_result(uuid, integer, integer, text) FROM authenticated;

CREATE OR REPLACE FUNCTION public.complete_challenge(
  _challenge_id uuid,
  _opponent_id uuid,
  _name text,
  _score integer,
  _seconds integer
)
RETURNS public.challenges
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  c public.challenges;
  w uuid;
BEGIN
  SELECT * INTO c FROM public.challenges WHERE id = _challenge_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Challenge not found'; END IF;
  IF c.status <> 'open' THEN RAISE EXCEPTION 'Challenge already finished'; END IF;
  IF c.creator_id = _opponent_id THEN RAISE EXCEPTION 'You cannot face your own challenge'; END IF;
  IF _score < 0 OR _score > 6 OR _seconds < 0 OR _seconds > 7200 THEN RAISE EXCEPTION 'Invalid result'; END IF;

  -- Time is shown for fun, but never decides the winner because client clocks are not authoritative.
  IF _score > c.creator_score THEN
    w := _opponent_id;
  ELSIF _score = c.creator_score THEN
    w := NULL;
  ELSE
    w := c.creator_id;
  END IF;

  UPDATE public.challenges SET
    opponent_id = _opponent_id,
    opponent_name = left(coalesce(_name, 'Friend'), 60),
    opponent_score = _score,
    opponent_seconds = _seconds,
    winner_id = w,
    status = 'done',
    completed_at = now()
  WHERE id = _challenge_id RETURNING * INTO c;

  IF w IS NOT NULL THEN
    UPDATE public.profiles SET credits = credits + c.reward, updated_at = now() WHERE id = w;
  ELSE
    UPDATE public.profiles SET credits = credits + c.reward / 2, updated_at = now() WHERE id IN (c.creator_id, _opponent_id);
  END IF;
  RETURN c;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.complete_challenge(uuid, uuid, text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_challenge(uuid, uuid, text, integer, integer) TO service_role;

-- Capture country during email sign-up when supplied in user metadata.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url, country)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    NULLIF(trim(new.raw_user_meta_data->>'country'), '')
  );
  RETURN new;
END;
$$;
