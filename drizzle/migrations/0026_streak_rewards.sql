BEGIN;

-- Missed days that a Pro student's streak freeze covered.
CREATE TABLE IF NOT EXISTS public.student_streak_freezes (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  missed_day date NOT NULL,
  PRIMARY KEY (user_id, missed_day)
);
ALTER TABLE public.student_streak_freezes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.student_streak_freezes FROM PUBLIC, anon, authenticated;

-- Same as 0015, plus the freeze: a Pro student who missed exactly one day keeps the streak,
-- up to two times in a calendar month (Cairo time).
CREATE OR REPLACE FUNCTION public.check_in_student()
RETURNS TABLE(streak_days integer, credits_awarded integer, new_check_in boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  student_id uuid := auth.uid();
  today date;
  last_check_in public.student_check_ins%ROWTYPE;
  days integer;
  reward integer;
  frozen boolean := false;
BEGIN
  IF student_id IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles
    WHERE user_id = student_id AND account_type = 'student'
  ) THEN
    RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501';
  END IF;

  -- Use the same per-wallet lock as practice awards and redemptions.
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(student_id::text, 1));
  today := (pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date;

  SELECT entry.* INTO last_check_in
  FROM public.student_check_ins AS entry
  WHERE entry.user_id = student_id
  ORDER BY entry.check_in_day DESC
  LIMIT 1;

  IF last_check_in.check_in_day = today THEN
    RETURN QUERY SELECT last_check_in.streak_days, last_check_in.credits_awarded, false;
    RETURN;
  END IF;

  IF last_check_in.check_in_day = today - 2 AND public.has_active_pro() THEN
    frozen := (
      SELECT pg_catalog.count(*) < 2 FROM public.student_streak_freezes AS f
      WHERE f.user_id = student_id
        AND pg_catalog.date_trunc('month', f.missed_day::timestamp)
          = pg_catalog.date_trunc('month', (today - 1)::timestamp)
    );
    IF frozen THEN
      INSERT INTO public.student_streak_freezes (user_id, missed_day)
      VALUES (student_id, today - 1);
    END IF;
  END IF;

  days := CASE WHEN last_check_in.check_in_day = today - 1 OR frozen
               THEN last_check_in.streak_days + 1 ELSE 1 END;
  reward := 5 + CASE WHEN days % 7 = 0 THEN 10 ELSE 0 END
              + CASE WHEN days % 30 = 0 THEN 25 ELSE 0 END;

  INSERT INTO public.student_check_ins (user_id, check_in_day, streak_days, credits_awarded)
  VALUES (student_id, today, days, reward);
  UPDATE public.profiles
  SET credits = credits + reward, updated_at = pg_catalog.now()
  WHERE id = student_id;

  RETURN QUERY SELECT days, reward, true;
END;
$$;

REVOKE ALL ON FUNCTION public.check_in_student() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_in_student() TO authenticated;

-- The longest streak the student ever reached. It decides the streak discount, so a
-- discount once earned is kept after the streak ends.
CREATE OR REPLACE FUNCTION public.best_streak()
RETURNS integer LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT coalesce(max(c.streak_days), 0) FROM public.student_check_ins AS c
  WHERE c.user_id = auth.uid();
$$;
REVOKE ALL ON FUNCTION public.best_streak() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.best_streak() TO authenticated;

COMMIT;

NOTIFY pgrst, 'reload schema';
