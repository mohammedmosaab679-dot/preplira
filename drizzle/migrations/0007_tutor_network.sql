-- Apply after 0000..0006 in the same Supabase project. No public contact details.
CREATE TABLE IF NOT EXISTS public.tutor_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL CHECK(char_length(display_name) BETWEEN 2 AND 80),
  subject text NOT NULL CHECK(subject IN ('Reading & Writing','Math','Both sections')),
  language text NOT NULL CHECK(language IN ('English','Arabic','English & Arabic')),
  bio text NOT NULL CHECK(char_length(bio) BETWEEN 30 AND 1000),
  qualifications text NOT NULL CHECK(char_length(qualifications) BETWEEN 5 AND 500),
  availability text NOT NULL CHECK(char_length(availability) BETWEEN 3 AND 200),
  rate_cents integer NOT NULL CHECK(rate_cents BETWEEN 0 AND 100000),
  listing_state text NOT NULL DEFAULT 'pending' CHECK(listing_state IN ('draft','pending','published')),
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.tutor_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tutor_id uuid NOT NULL REFERENCES public.tutor_profiles(user_id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  message text NOT NULL CHECK(char_length(message) BETWEEN 10 AND 1000),
  status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','accepted','declined')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK(tutor_id <> student_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS one_pending_tutor_request ON public.tutor_requests(tutor_id,student_id) WHERE status='pending';
ALTER TABLE public.tutor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutor_requests ENABLE ROW LEVEL SECURITY;
GRANT SELECT, DELETE ON public.tutor_profiles TO authenticated;
GRANT SELECT ON public.tutor_profiles TO anon;
GRANT INSERT(user_id,display_name,subject,language,bio,qualifications,availability,rate_cents,listing_state), UPDATE(user_id,display_name,subject,language,bio,qualifications,availability,rate_cents,listing_state) ON public.tutor_profiles TO authenticated;
GRANT ALL ON public.tutor_profiles,public.tutor_requests TO service_role;
CREATE POLICY tutor_profiles_read ON public.tutor_profiles FOR SELECT USING ((listing_state='published' AND verified_at IS NOT NULL) OR auth.uid()=user_id);
CREATE POLICY tutor_profiles_insert ON public.tutor_profiles FOR INSERT TO authenticated WITH CHECK(auth.uid()=user_id AND verified_at IS NULL AND listing_state IN ('draft','pending'));
CREATE POLICY tutor_profiles_update ON public.tutor_profiles FOR UPDATE TO authenticated USING(auth.uid()=user_id) WITH CHECK(auth.uid()=user_id);
CREATE POLICY tutor_profiles_delete ON public.tutor_profiles FOR DELETE TO authenticated USING(auth.uid()=user_id);
-- Editing an approved profile invalidates approval. Only the service role can verify/re-publish.
CREATE OR REPLACE FUNCTION public.reset_tutor_verification() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF current_user NOT IN ('service_role','postgres','supabase_admin') THEN NEW.verified_at=NULL; NEW.listing_state='pending'; END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER tutor_profile_changed BEFORE UPDATE OF display_name,subject,language,bio,qualifications,availability,rate_cents ON public.tutor_profiles FOR EACH ROW EXECUTE FUNCTION public.reset_tutor_verification();
GRANT SELECT ON public.tutor_requests TO authenticated;
GRANT INSERT(tutor_id,student_id,message) ON public.tutor_requests TO authenticated;
GRANT UPDATE(status) ON public.tutor_requests TO authenticated;
CREATE POLICY tutor_requests_read ON public.tutor_requests FOR SELECT TO authenticated USING(auth.uid()=student_id OR auth.uid()=tutor_id);
CREATE POLICY tutor_requests_insert ON public.tutor_requests FOR INSERT TO authenticated WITH CHECK(auth.uid()=student_id AND tutor_id<>auth.uid() AND EXISTS(SELECT 1 FROM public.tutor_profiles p WHERE p.user_id=tutor_id AND p.listing_state='published' AND p.verified_at IS NOT NULL));
CREATE POLICY tutor_requests_update ON public.tutor_requests FOR UPDATE TO authenticated USING(auth.uid()=tutor_id) WITH CHECK(auth.uid()=tutor_id AND status IN ('accepted','declined'));
-- Existing classroom policies enforce teacher ownership and student membership.
-- Realtime subscriptions retain RLS. Enable only the class tables that need updates.
DO $$ BEGIN
 IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname='supabase_realtime') THEN
  BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.classroom_submissions; EXCEPTION WHEN duplicate_object THEN NULL; END;
  BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.classroom_assignments; EXCEPTION WHEN duplicate_object THEN NULL; END;
  BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.classroom_members; EXCEPTION WHEN duplicate_object THEN NULL; END;
 END IF;
END $$;
