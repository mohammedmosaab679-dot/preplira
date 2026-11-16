-- Course discovery is opt-in. Existing private classrooms are not listed automatically.
ALTER TABLE public.classrooms ADD COLUMN listed boolean NOT NULL DEFAULT false;
CREATE FUNCTION public.browse_student_courses() RETURNS TABLE(id uuid,title text,description text,teacher_name text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT c.id,c.title,c.description,left(coalesce(nullif(u.raw_user_meta_data->>'full_name',''),'Teacher'),100)
 FROM public.classrooms c JOIN auth.users u ON u.id=c.teacher_id
 WHERE c.listed AND c.status='published' AND c.enrollment_open
 AND EXISTS(SELECT 1 FROM public.account_roles r WHERE r.user_id=auth.uid() AND r.account_type='student')
 ORDER BY c.created_at DESC LIMIT 100;
$$;
REVOKE ALL ON FUNCTION public.browse_student_courses() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.browse_student_courses() TO authenticated;
CREATE TABLE public.course_questions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),class_id uuid NOT NULL REFERENCES public.classrooms(id) ON DELETE CASCADE,
 author_id uuid NOT NULL REFERENCES auth.users(id),author_name text NOT NULL CHECK(char_length(author_name) BETWEEN 1 AND 100),
 title text NOT NULL CHECK(char_length(title) BETWEEN 3 AND 150),body text NOT NULL CHECK(char_length(body) BETWEEN 1 AND 5000),
 resolved boolean NOT NULL DEFAULT false,created_at timestamptz NOT NULL DEFAULT now(),UNIQUE(id,class_id)
);
CREATE TABLE public.course_question_replies (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),question_id uuid NOT NULL,class_id uuid NOT NULL,
 author_id uuid NOT NULL REFERENCES auth.users(id),author_name text NOT NULL CHECK(char_length(author_name) BETWEEN 1 AND 100),
 body text NOT NULL CHECK(char_length(body) BETWEEN 1 AND 3000),created_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY(question_id,class_id) REFERENCES public.course_questions(id,class_id) ON DELETE CASCADE
);
ALTER TABLE public.course_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_question_replies ENABLE ROW LEVEL SECURITY;
GRANT SELECT,INSERT ON public.course_questions,public.course_question_replies TO authenticated;
GRANT UPDATE(resolved) ON public.course_questions TO authenticated;
CREATE POLICY "Course members read questions" ON public.course_questions FOR SELECT TO authenticated USING(public.owns_class(class_id) OR public.enrolled_in_class(class_id));
CREATE POLICY "Course members ask questions" ON public.course_questions FOR INSERT TO authenticated WITH CHECK(author_id=auth.uid() AND NOT resolved AND (public.owns_class(class_id) OR public.enrolled_in_class(class_id)));
CREATE POLICY "Teachers resolve course questions" ON public.course_questions FOR UPDATE TO authenticated USING(public.owns_class(class_id)) WITH CHECK(public.owns_class(class_id));
CREATE POLICY "Course members read replies" ON public.course_question_replies FOR SELECT TO authenticated USING(public.owns_class(class_id) OR public.enrolled_in_class(class_id));
CREATE POLICY "Course members reply as themselves" ON public.course_question_replies FOR INSERT TO authenticated WITH CHECK(author_id=auth.uid() AND (public.owns_class(class_id) OR public.enrolled_in_class(class_id)));
CREATE INDEX ON public.course_questions(class_id,created_at DESC);
CREATE INDEX ON public.course_question_replies(class_id,question_id,created_at);
