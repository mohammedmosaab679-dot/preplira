-- OWNER ONLY. Run in the Supabase SQL editor after creating the tester account in the app.
-- Gives ONE test student account Pro until the date below. It does not touch any other account.
-- 1) Sign up at https://preplira.fyi/auth with a throwaway email, e.g. preplira.tester@<your domain>.
-- 2) Replace the email below, run this, and give raters the email and password in the form.
-- 3) When rating ends: run the DELETE at the bottom and change the tester password or delete the user.
INSERT INTO public.pro_subscriptions (user_id, status, current_period_end)
SELECT id, 'active', now() + interval '14 days'
FROM auth.users
WHERE email = 'REPLACE_WITH_TESTER_EMAIL'
ON CONFLICT (user_id) DO UPDATE SET status = 'active', current_period_end = excluded.current_period_end;

-- After rating:
-- DELETE FROM public.pro_subscriptions WHERE user_id = (SELECT id FROM auth.users WHERE email = 'REPLACE_WITH_TESTER_EMAIL');
