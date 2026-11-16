-- Future awards only. Existing wallets, ranks, rewards and permissions are unchanged.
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

  allowed_points := greatest(0, least(_points, 100 - awarded_today));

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

CREATE OR REPLACE FUNCTION public.finish_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;p public.competition_players;entry public.competition_players;before_credits integer;after_credits integer;points integer;best integer;winners integer;bonus integer;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.status NOT IN ('active','finished') OR now()<r.starts_at THEN RAISE EXCEPTION 'Session has not started';END IF;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id) THEN RAISE EXCEPTION 'Join this room first';END IF;
 -- All credit locks are taken in a stable order, including when both friends finish together.
 FOR entry IN SELECT * FROM public.competition_players WHERE room_id=r.id ORDER BY user_id LOOP PERFORM pg_advisory_xact_lock(hashtextextended(entry.user_id::text,1));END LOOP;
 UPDATE public.competition_players SET finished_at=now() WHERE room_id=r.id AND finished_at IS NULL AND (user_id=_user_id OR now()>=r.ends_at);
 FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND finished_at IS NOT NULL LOOP
  points:=least(CASE WHEN r.mode='rain' THEN 20 ELSE 75 END,p.correct);
  SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
  SELECT public.award_practice_credits(p.user_id,'arena-base:'||r.id::text,points) INTO after_credits;
  UPDATE public.competition_players SET credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND finished_at IS NULL) THEN
  SELECT max(correct) INTO best FROM public.competition_players WHERE room_id=r.id;
  SELECT count(*) INTO winners FROM public.competition_players WHERE room_id=r.id AND correct=best;
  FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND NOT bonus_settled LOOP
   bonus:=CASE WHEN r.solo OR best<=0 OR p.correct<>best THEN 0 ELSE (CASE WHEN r.mode='rain' THEN 2 ELSE 5 END)/winners END;
   SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
   SELECT public.award_practice_credits(p.user_id,'arena-bonus:'||r.id::text,bonus) INTO after_credits;
   UPDATE public.competition_players SET bonus_settled=true,credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
  END LOOP;
  UPDATE public.competition_rooms SET status='finished' WHERE id=r.id;
 END IF;
END $$;

-- Legacy six-question friend duels use the same verified daily budget.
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
  participant uuid;
BEGIN
  SELECT * INTO c FROM public.challenges WHERE id = _challenge_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Challenge not found'; END IF;
  IF c.status <> 'open' THEN RAISE EXCEPTION 'Challenge already finished'; END IF;
  IF c.creator_id = _opponent_id THEN RAISE EXCEPTION 'You cannot face your own challenge'; END IF;
  IF _score < 0 OR _score > 6 OR _seconds < 0 OR _seconds > 7200 THEN RAISE EXCEPTION 'Invalid result'; END IF;

  IF (SELECT count(*) FROM public.account_roles WHERE user_id IN (c.creator_id, _opponent_id) AND account_type = 'student') <> 2 THEN RAISE EXCEPTION 'Student accounts only'; END IF;
  FOR participant IN SELECT id FROM public.profiles WHERE id IN (c.creator_id, _opponent_id) ORDER BY id LOOP
    PERFORM pg_advisory_xact_lock(hashtextextended(participant::text,1));
  END LOOP;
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

  IF greatest(c.creator_score,_score)>0 THEN
    IF w IS NOT NULL THEN
      PERFORM public.award_practice_credits(w,'duel:'||c.id::text,least(c.reward,5));
    ELSE
      PERFORM public.award_practice_credits(c.creator_id,'duel:'||c.id::text,least(c.reward,5)/2);
      PERFORM public.award_practice_credits(_opponent_id,'duel:'||c.id::text,least(c.reward,5)/2);
    END IF;
  END IF;
  RETURN c;
END;
$$;
