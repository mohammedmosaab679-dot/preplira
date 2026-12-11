BEGIN;

-- Anonymous visitor counts: one row per day and page. No user, device or address is stored.
CREATE TABLE IF NOT EXISTS public.page_views_daily (
  day date NOT NULL,
  page text NOT NULL,
  views integer NOT NULL DEFAULT 0,
  signed_in_views integer NOT NULL DEFAULT 0,
  PRIMARY KEY (day, page)
);
ALTER TABLE public.page_views_daily ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.page_views_daily FROM PUBLIC, anon, authenticated;

-- Only known pages are counted, so nobody can fill the table with made-up names.
-- Keep in step with COUNTED_PAGES in src/lib/page-views.ts.
CREATE OR REPLACE FUNCTION public.record_page_view(_page text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  signed integer := CASE WHEN auth.uid() IS NULL THEN 0 ELSE 1 END;
BEGIN
  IF _page IS NULL OR _page <> ALL (ARRAY[
    '/home','/about','/ai-chat','/auth','/challenge','/challenges','/classroom','/compete',
    '/competitive','/credit-store','/dashboard','/december-outlook','/desmos-practice',
    '/diagnostic','/english','/exams','/full-test','/learn','/lesson','/math','/math-lab',
    '/mistake-lab','/mock-exam','/practice','/pro','/question-bank','/ranks','/real-exams',
    '/review-plan','/revision','/rewards','/rule-lab','/student','/teacher','/tips',
    '/tournaments','/training','/videos','/vocab'
  ]) THEN
    RETURN;
  END IF;
  INSERT INTO public.page_views_daily AS v (day, page, views, signed_in_views)
    VALUES ((pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date, _page, 1, signed)
    ON CONFLICT (day, page) DO UPDATE
    SET views = v.views + 1, signed_in_views = v.signed_in_views + signed;
END;
$$;
REVOKE ALL ON FUNCTION public.record_page_view(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_page_view(text) TO anon, authenticated;

-- Browser notification addresses for students who asked for streak reminders. The address is
-- limited to the browser makers' push services because the server sends requests to it.
CREATE TABLE IF NOT EXISTS public.push_subscriptions (
  endpoint text PRIMARY KEY CHECK (
    length(endpoint) <= 1000 AND endpoint ~
    '^https://([a-z0-9-]+\.)*(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)/'
  ),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_sent_day date
);
CREATE INDEX IF NOT EXISTS push_subscriptions_user_idx ON public.push_subscriptions (user_id);
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.push_subscriptions FROM PUBLIC, anon, authenticated;
GRANT SELECT, DELETE ON public.push_subscriptions TO service_role;

CREATE OR REPLACE FUNCTION public.save_push_subscription(_endpoint text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  student uuid := auth.uid();
BEGIN
  IF student IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.account_roles WHERE user_id = student AND account_type = 'student'
  ) THEN
    RAISE EXCEPTION 'Student accounts only' USING ERRCODE = '42501';
  END IF;
  INSERT INTO public.push_subscriptions (endpoint, user_id) VALUES (_endpoint, student)
    ON CONFLICT (endpoint) DO UPDATE SET user_id = student;
  -- Keep the five newest devices.
  DELETE FROM public.push_subscriptions WHERE user_id = student AND endpoint NOT IN (
    SELECT endpoint FROM public.push_subscriptions WHERE user_id = student
    ORDER BY (endpoint = _endpoint) DESC, created_at DESC LIMIT 5
  );
END;
$$;
REVOKE ALL ON FUNCTION public.save_push_subscription(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_push_subscription(text) TO authenticated;

CREATE OR REPLACE FUNCTION public.delete_push_subscription(_endpoint text)
RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = ''
AS $$
  DELETE FROM public.push_subscriptions WHERE endpoint = _endpoint AND user_id = auth.uid();
$$;
REVOKE ALL ON FUNCTION public.delete_push_subscription(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_push_subscription(text) TO authenticated;

-- Server only. Claims up to _limit devices whose owner checked in yesterday but not today
-- (their streak ends tonight), marking them so each gets one reminder a day.
CREATE OR REPLACE FUNCTION public.claim_streak_reminders(_limit integer)
RETURNS TABLE (endpoint text) LANGUAGE sql SECURITY DEFINER SET search_path = ''
AS $$
  WITH today AS (
    SELECT (pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date AS day
  ), due AS (
    SELECT s.endpoint FROM public.push_subscriptions s, today
    WHERE s.last_sent_day IS DISTINCT FROM today.day
      AND EXISTS (SELECT 1 FROM public.student_check_ins c
        WHERE c.user_id = s.user_id AND c.check_in_day = today.day - 1)
      AND NOT EXISTS (SELECT 1 FROM public.student_check_ins c
        WHERE c.user_id = s.user_id AND c.check_in_day = today.day)
    ORDER BY s.created_at
    LIMIT least(greatest(_limit, 0), 100)
    FOR UPDATE OF s SKIP LOCKED
  )
  UPDATE public.push_subscriptions p SET last_sent_day = today.day
  FROM due, today WHERE p.endpoint = due.endpoint
  RETURNING p.endpoint;
$$;
REVOKE ALL ON FUNCTION public.claim_streak_reminders(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_streak_reminders(integer) TO service_role;

-- The owner's stats page. Only the creator account may call it.
CREATE OR REPLACE FUNCTION public.owner_stats()
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  today date := (pg_catalog.clock_timestamp() AT TIME ZONE 'Africa/Cairo')::date;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND creator_mode) THEN
    RAISE EXCEPTION 'Owner only' USING ERRCODE = '42501';
  END IF;
  RETURN jsonb_build_object(
    'students', (SELECT count(*) FROM public.account_roles WHERE account_type = 'student'),
    'newAccounts7', (SELECT count(*) FROM public.profiles WHERE created_at > now() - interval '7 days'),
    'activeToday', (SELECT count(*) FROM public.student_check_ins WHERE check_in_day = today),
    'active7', (SELECT count(DISTINCT user_id) FROM public.student_check_ins WHERE check_in_day > today - 7),
    'reminderStudents', (SELECT count(DISTINCT user_id) FROM public.push_subscriptions),
    'pages', coalesce((SELECT jsonb_agg(p ORDER BY p.views DESC) FROM (
      SELECT page, sum(views) AS views, sum(signed_in_views) AS "signedIn"
      FROM public.page_views_daily WHERE day > today - 30 GROUP BY page) p), '[]'::jsonb),
    'days', coalesce((SELECT jsonb_agg(d ORDER BY d.day DESC) FROM (
      SELECT day, sum(views) AS views
      FROM public.page_views_daily WHERE day > today - 14 GROUP BY day) d), '[]'::jsonb)
  );
END;
$$;
REVOKE ALL ON FUNCTION public.owner_stats() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.owner_stats() TO authenticated;

COMMIT;

NOTIFY pgrst, 'reload schema';
