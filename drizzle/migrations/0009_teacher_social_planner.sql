CREATE TABLE public.teacher_social_accounts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 platform text NOT NULL CHECK(platform IN ('Instagram','TikTok','YouTube','Facebook','LinkedIn','Other')),
 display_name text NOT NULL CHECK(char_length(display_name) BETWEEN 1 AND 100),
 profile_url text NOT NULL CHECK(profile_url ~ '^https?://' AND char_length(profile_url)<=2000),
 audience text NOT NULL DEFAULT '' CHECK(char_length(audience)<=1000),
 voice text NOT NULL DEFAULT '' CHECK(char_length(voice)<=1000),
 goal text NOT NULL DEFAULT '' CHECK(char_length(goal)<=1000), created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.teacher_social_accounts ENABLE ROW LEVEL SECURITY;
GRANT SELECT,INSERT,DELETE ON public.teacher_social_accounts TO authenticated;
GRANT UPDATE(platform,display_name,profile_url,audience,voice,goal) ON public.teacher_social_accounts TO authenticated;
CREATE POLICY "Teachers read own social accounts" ON public.teacher_social_accounts FOR SELECT TO authenticated USING(public.is_teacher() AND teacher_id=auth.uid());
CREATE POLICY "Teachers add own social accounts" ON public.teacher_social_accounts FOR INSERT TO authenticated WITH CHECK(public.is_teacher() AND teacher_id=auth.uid());
CREATE POLICY "Teachers edit own social accounts" ON public.teacher_social_accounts FOR UPDATE TO authenticated USING(public.is_teacher() AND teacher_id=auth.uid()) WITH CHECK(public.is_teacher() AND teacher_id=auth.uid());
CREATE POLICY "Teachers remove own social accounts" ON public.teacher_social_accounts FOR DELETE TO authenticated USING(public.is_teacher() AND teacher_id=auth.uid());
CREATE TABLE public.teacher_content_plans (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 account_id uuid NOT NULL REFERENCES public.teacher_social_accounts(id) ON DELETE CASCADE,
 title text NOT NULL CHECK(char_length(title) BETWEEN 3 AND 150), content jsonb NOT NULL,
 status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','used')), created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.teacher_content_plans ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.teacher_content_plans TO authenticated;
GRANT UPDATE(status) ON public.teacher_content_plans TO authenticated;
GRANT ALL ON public.teacher_content_plans TO service_role;
CREATE POLICY "Teachers read own content plans" ON public.teacher_content_plans FOR SELECT TO authenticated USING(public.is_teacher() AND teacher_id=auth.uid());
CREATE POLICY "Teachers track their own plan use" ON public.teacher_content_plans FOR UPDATE TO authenticated USING(public.is_teacher() AND teacher_id=auth.uid()) WITH CHECK(public.is_teacher() AND teacher_id=auth.uid());
CREATE INDEX ON public.teacher_social_accounts(teacher_id,created_at DESC);
CREATE INDEX ON public.teacher_content_plans(teacher_id,account_id,created_at DESC);
