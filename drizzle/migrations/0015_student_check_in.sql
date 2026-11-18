CREATE TABLE IF NOT EXISTS public.student_check_ins (
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  check_in_day date NOT NULL,
  streak_days integer NOT NULL CHECK (streak_days > 0),
  credits_awarded integer NOT NULL CHECK (credits_awarded BETWEEN 5 AND 40),
  PRIMARY KEY (user_id, check_in_day)
);

ALTER TABLE public.student_check_ins ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.student_check_ins FROM PUBLIC, anon, authenticated;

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

  days := CASE WHEN last_check_in.check_in_day = today - 1 THEN last_check_in.streak_days + 1 ELSE 1 END;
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
NOTIFY pgrst, 'reload schema';
