-- The SAT English Lab classroom and Pro structures.
-- Apply after 0000..0004. This script is intended for Supabase PostgreSQL.

CREATE TABLE IF NOT EXISTS public.classrooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL CHECK (char_length(title) BETWEEN 3 AND 100),
  join_code text NOT NULL UNIQUE CHECK (char_length(join_code) BETWEEN 6 AND 24),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS classrooms_teacher_idx ON public.classrooms (teacher_id);

CREATE TABLE IF NOT EXISTS public.classroom_members (
  class_id uuid NOT NULL REFERENCES public.classrooms(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  joined_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (class_id, student_id)
);
CREATE INDEX IF NOT EXISTS classroom_members_student_idx ON public.classroom_members(student_id);

CREATE TABLE IF NOT EXISTS public.classroom_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES public.classrooms(id) ON DELETE CASCADE,
  teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL CHECK(char_length(title) BETWEEN 3 AND 150),
  instructions text NOT NULL DEFAULT '',
  resource_url text,
  due_at timestamptz,
  points integer NOT NULL DEFAULT 100 CHECK(points BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS classroom_assignments_class_idx ON public.classroom_assignments(class_id,created_at DESC);

CREATE TABLE IF NOT EXISTS public.classroom_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assignment_id uuid NOT NULL REFERENCES public.classroom_assignments(id) ON DELETE CASCADE,
  student_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  body text NOT NULL DEFAULT '' CHECK(char_length(body)<=15000),
  score integer CHECK(score BETWEEN 0 AND 1000),
  feedback text CHECK(char_length(feedback)<=5000),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  graded_at timestamptz,
  UNIQUE(assignment_id,student_id)
);
CREATE INDEX IF NOT EXISTS classroom_submissions_student_idx ON public.classroom_submissions(student_id,submitted_at DESC);

CREATE TABLE IF NOT EXISTS public.classroom_materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL REFERENCES public.classrooms(id) ON DELETE CASCADE,
  teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL CHECK(char_length(title) BETWEEN 1 AND 150),
  file_path text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.pro_subscriptions (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id text UNIQUE,
  stripe_subscription_id text UNIQUE,
  status text NOT NULL DEFAULT 'inactive' CHECK(status IN ('active','trialing','past_due','unpaid','canceled','incomplete','incomplete_expired','paused','inactive')),
  current_period_end timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS pro_subscription_stripe_idx ON public.pro_subscriptions(stripe_subscription_id);

-- SECURITY DEFINER helpers avoid circular RLS policies. All identities come from auth.uid(), never caller-supplied ids.
CREATE OR REPLACE FUNCTION public.owns_class(_class_id uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.classrooms WHERE id=_class_id AND teacher_id=auth.uid());
$$;
CREATE OR REPLACE FUNCTION public.enrolled_in_class(_class_id uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.classroom_members WHERE class_id=_class_id AND student_id=auth.uid());
$$;
REVOKE ALL ON FUNCTION public.owns_class(uuid),public.enrolled_in_class(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.owns_class(uuid),public.enrolled_in_class(uuid) TO authenticated;

ALTER TABLE public.classrooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classroom_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classroom_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classroom_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classroom_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pro_subscriptions ENABLE ROW LEVEL SECURITY;

GRANT SELECT,INSERT,UPDATE,DELETE ON public.classrooms TO authenticated;
CREATE POLICY "Teachers and members view classes" ON public.classrooms FOR SELECT TO authenticated
USING (teacher_id=auth.uid() OR public.enrolled_in_class(id));
CREATE POLICY "Teachers create classes" ON public.classrooms FOR INSERT TO authenticated
WITH CHECK (teacher_id=auth.uid());
CREATE POLICY "Teachers update classes" ON public.classrooms FOR UPDATE TO authenticated
USING (teacher_id=auth.uid()) WITH CHECK(teacher_id=auth.uid());
CREATE POLICY "Teachers delete classes" ON public.classrooms FOR DELETE TO authenticated USING(teacher_id=auth.uid());

GRANT SELECT,DELETE ON public.classroom_members TO authenticated;
CREATE POLICY "Teachers and students view class roster" ON public.classroom_members FOR SELECT TO authenticated
USING (student_id=auth.uid() OR public.owns_class(class_id));
CREATE POLICY "Teachers can remove students" ON public.classroom_members FOR DELETE TO authenticated USING (public.owns_class(class_id) OR student_id=auth.uid());
CREATE OR REPLACE FUNCTION public.join_classroom(_join_code text) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE c public.classrooms; BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Log in to join a class'; END IF;
  SELECT * INTO c FROM public.classrooms WHERE join_code=upper(trim(_join_code));
  IF NOT FOUND THEN RAISE EXCEPTION 'Invalid class code'; END IF;
  IF c.teacher_id=auth.uid() THEN RAISE EXCEPTION 'You already own this class'; END IF;
  INSERT INTO public.classroom_members(class_id,student_id) VALUES (c.id,auth.uid()) ON CONFLICT DO NOTHING;
  RETURN c.id;
END $$;
REVOKE ALL ON FUNCTION public.join_classroom(text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.join_classroom(text) TO authenticated;

GRANT SELECT,INSERT,DELETE ON public.classroom_assignments TO authenticated;
GRANT UPDATE (title,instructions,resource_url,due_at,points) ON public.classroom_assignments TO authenticated;
CREATE POLICY "View accessible assignments" ON public.classroom_assignments FOR SELECT TO authenticated
USING (public.owns_class(class_id) OR public.enrolled_in_class(class_id));
CREATE POLICY "Teachers create assignments" ON public.classroom_assignments FOR INSERT TO authenticated
WITH CHECK(teacher_id=auth.uid() AND public.owns_class(class_id));
CREATE POLICY "Teachers edit assignments" ON public.classroom_assignments FOR UPDATE TO authenticated
USING(teacher_id=auth.uid() AND public.owns_class(class_id)) WITH CHECK(teacher_id=auth.uid() AND public.owns_class(class_id));
CREATE POLICY "Teachers delete assignments" ON public.classroom_assignments FOR DELETE TO authenticated
USING(teacher_id=auth.uid() AND public.owns_class(class_id));

GRANT SELECT,INSERT ON public.classroom_submissions TO authenticated;
GRANT UPDATE (body,submitted_at) ON public.classroom_submissions TO authenticated;
CREATE POLICY "Teacher and student read submissions" ON public.classroom_submissions FOR SELECT TO authenticated
USING (student_id=auth.uid() OR EXISTS(SELECT 1 FROM public.classroom_assignments a WHERE a.id=assignment_id AND public.owns_class(a.class_id)));
CREATE POLICY "Students submit assignments" ON public.classroom_submissions FOR INSERT TO authenticated
WITH CHECK (student_id=auth.uid() AND EXISTS(SELECT 1 FROM public.classroom_assignments a WHERE a.id=assignment_id AND public.enrolled_in_class(a.class_id)));
CREATE POLICY "Students revise own submissions" ON public.classroom_submissions FOR UPDATE TO authenticated
USING(student_id=auth.uid() AND graded_at IS NULL)
WITH CHECK(student_id=auth.uid() AND graded_at IS NULL);

CREATE OR REPLACE FUNCTION public.grade_classroom_submission(_submission_id uuid,_score integer,_feedback text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE a public.classroom_assignments; BEGIN
  SELECT a.* INTO a FROM public.classroom_assignments a JOIN public.classroom_submissions s ON s.assignment_id=a.id WHERE s.id=_submission_id;
  IF NOT FOUND OR NOT public.owns_class(a.class_id) THEN RAISE EXCEPTION 'Not authorized to grade'; END IF;
  IF _score<0 OR _score>a.points THEN RAISE EXCEPTION 'Score exceeds assignment maximum'; END IF;
  UPDATE public.classroom_submissions SET score=_score,feedback=left(_feedback,5000),graded_at=now() WHERE id=_submission_id;
END $$;
REVOKE ALL ON FUNCTION public.grade_classroom_submission(uuid,integer,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.grade_classroom_submission(uuid,integer,text) TO authenticated;

GRANT SELECT,INSERT,DELETE ON public.classroom_materials TO authenticated;
CREATE POLICY "Members view files" ON public.classroom_materials FOR SELECT TO authenticated
USING(public.owns_class(class_id) OR public.enrolled_in_class(class_id));
CREATE POLICY "Teacher registers file" ON public.classroom_materials FOR INSERT TO authenticated
WITH CHECK(teacher_id=auth.uid() AND public.owns_class(class_id) AND split_part(file_path,'/',1)=class_id::text);
CREATE POLICY "Teacher removes file" ON public.classroom_materials FOR DELETE TO authenticated
USING(teacher_id=auth.uid() AND public.owns_class(class_id));

-- Private storage bucket: no public file listing. The class UUID is the first path component.
INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
VALUES ('classroom-materials','classroom-materials',false,15728640,ARRAY['application/pdf','image/png','image/jpeg','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
ON CONFLICT (id) DO NOTHING;
CREATE POLICY "Teacher uploads files" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id='classroom-materials' AND public.owns_class((split_part(name,'/',1))::uuid));
CREATE POLICY "Class members download files" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id='classroom-materials' AND (public.owns_class((split_part(name,'/',1))::uuid) OR public.enrolled_in_class((split_part(name,'/',1))::uuid)));
CREATE POLICY "Teacher deletes files" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id='classroom-materials' AND public.owns_class((split_part(name,'/',1))::uuid));

GRANT SELECT ON public.pro_subscriptions TO authenticated;
CREATE POLICY "Users view own pro subscription" ON public.pro_subscriptions FOR SELECT TO authenticated
USING (user_id=auth.uid());
REVOKE INSERT,UPDATE,DELETE ON public.pro_subscriptions FROM authenticated,anon;
GRANT ALL ON public.pro_subscriptions TO service_role;

-- Browser users cannot modify points, teacher grades, or subscription statuses directly.
