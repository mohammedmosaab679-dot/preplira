CREATE TABLE public.challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id integer NOT NULL,
  creator_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  creator_name text NOT NULL DEFAULT 'Player',
  creator_score integer NOT NULL,
  creator_seconds integer NOT NULL,
  opponent_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  opponent_name text,
  opponent_score integer,
  opponent_seconds integer,
  winner_id uuid,
  reward integer NOT NULL DEFAULT 50,
  status text NOT NULL DEFAULT 'open',
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
GRANT SELECT ON public.challenges TO anon;
GRANT SELECT, INSERT ON public.challenges TO authenticated;
GRANT ALL ON public.challenges TO service_role;
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view challenges" ON public.challenges FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Users create own challenges" ON public.challenges FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = creator_id AND status = 'open' AND opponent_id IS NULL AND winner_id IS NULL AND reward = 50);

CREATE OR REPLACE FUNCTION public.submit_challenge_result(_challenge_id uuid, _score integer, _seconds integer, _name text)
RETURNS public.challenges
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  c public.challenges;
  w uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not signed in'; END IF;
  SELECT * INTO c FROM public.challenges WHERE id = _challenge_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Challenge not found'; END IF;
  IF c.status <> 'open' THEN RAISE EXCEPTION 'Challenge already finished'; END IF;
  IF c.creator_id = auth.uid() THEN RAISE EXCEPTION 'You cannot face your own challenge'; END IF;
  IF _score < 0 OR _score > 20 OR _seconds < 0 THEN RAISE EXCEPTION 'Invalid result'; END IF;

  IF _score > c.creator_score OR (_score = c.creator_score AND _seconds < c.creator_seconds) THEN
    w := auth.uid();
  ELSIF _score = c.creator_score AND _seconds = c.creator_seconds THEN
    w := NULL;
  ELSE
    w := c.creator_id;
  END IF;

  UPDATE public.challenges SET
    opponent_id = auth.uid(), opponent_name = left(coalesce(_name, 'Friend'), 60),
    opponent_score = _score, opponent_seconds = _seconds,
    winner_id = w, status = 'done', completed_at = now()
  WHERE id = _challenge_id RETURNING * INTO c;

  IF w IS NOT NULL THEN
    UPDATE public.profiles SET credits = credits + c.reward WHERE id = w;
  ELSE
    UPDATE public.profiles SET credits = credits + c.reward / 2 WHERE id IN (c.creator_id, auth.uid());
  END IF;
  RETURN c;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.submit_challenge_result(uuid, integer, integer, text) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.submit_challenge_result(uuid, integer, integer, text) TO authenticated;