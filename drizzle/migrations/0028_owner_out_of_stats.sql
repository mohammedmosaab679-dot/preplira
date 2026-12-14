BEGIN;

-- The owner asked that their own use never shows up in the site stats.
-- 1. A signed-in creator account adds no page view. (Signed out, the browser skips it itself
--    once the stats page has been opened there; see markOwnerDevice in src/lib/page-views.ts.)
-- 2. Every count on the owner's stats page leaves creator accounts out, past days included,
--    because those rows are tied to an account. Page views are anonymous and cannot be.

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
  IF EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND creator_mode) THEN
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
    'students', (SELECT count(*) FROM public.account_roles r WHERE r.account_type = 'student'
      AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = r.user_id AND p.creator_mode)),
    'newAccounts7', (SELECT count(*) FROM public.profiles
      WHERE created_at > now() - interval '7 days' AND NOT creator_mode),
    'activeToday', (SELECT count(*) FROM public.student_check_ins c WHERE c.check_in_day = today
      AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = c.user_id AND p.creator_mode)),
    'active7', (SELECT count(DISTINCT c.user_id) FROM public.student_check_ins c
      WHERE c.check_in_day > today - 7
      AND NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = c.user_id AND p.creator_mode)),
    'reminderStudents', (SELECT count(DISTINCT s.user_id) FROM public.push_subscriptions s
      WHERE NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = s.user_id AND p.creator_mode)),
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
