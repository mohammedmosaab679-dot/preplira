-- Apply after 0007. Account type is chosen once; metadata edits cannot change access.
CREATE TABLE public.account_roles (
 user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 account_type text CHECK (account_type IN ('teacher','student'))
);
ALTER TABLE public.account_roles ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.account_roles TO authenticated;
CREATE POLICY "Read own account type" ON public.account_roles FOR SELECT TO authenticated USING(user_id=auth.uid());
REVOKE INSERT,UPDATE,DELETE ON public.account_roles FROM authenticated,anon;
INSERT INTO public.account_roles(user_id,account_type)
SELECT u.id,CASE WHEN EXISTS(SELECT 1 FROM public.classrooms c WHERE c.teacher_id=u.id) THEN 'teacher'
 WHEN u.raw_user_meta_data->>'account_type' IN ('teacher','student') THEN u.raw_user_meta_data->>'account_type' ELSE NULL END FROM auth.users u;
CREATE FUNCTION public.initialize_account_type() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 INSERT INTO public.account_roles(user_id,account_type) VALUES(NEW.id,
 CASE WHEN NEW.raw_user_meta_data->>'account_type' IN ('teacher','student') THEN NEW.raw_user_meta_data->>'account_type' ELSE NULL END);
 RETURN NEW;
END $$;
CREATE TRIGGER initialize_account_type AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.initialize_account_type();
CREATE FUNCTION public.claim_account_type(_account_type text) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE chosen text; BEGIN
 IF auth.uid() IS NULL OR _account_type NOT IN ('teacher','student') THEN RAISE EXCEPTION 'Invalid account type'; END IF;
 UPDATE public.account_roles SET account_type=_account_type WHERE user_id=auth.uid() AND account_type IS NULL;
 SELECT account_type INTO chosen FROM public.account_roles WHERE user_id=auth.uid();
 RETURN chosen;
END $$;
CREATE FUNCTION public.is_teacher() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=auth.uid() AND account_type='teacher');
$$;
REVOKE ALL ON FUNCTION public.initialize_account_type(),public.claim_account_type(text),public.is_teacher() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.claim_account_type(text),public.is_teacher() TO authenticated;

ALTER TABLE public.classrooms ADD COLUMN description text NOT NULL DEFAULT '' CHECK(char_length(description)<=2000),
 ADD COLUMN status text NOT NULL DEFAULT 'published' CHECK(status IN ('draft','published')),
 ADD COLUMN enrollment_open boolean NOT NULL DEFAULT true;
ALTER TABLE public.classrooms ALTER COLUMN status SET DEFAULT 'draft', ALTER COLUMN enrollment_open SET DEFAULT false;
CREATE OR REPLACE FUNCTION public.owns_class(_class_id uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT public.is_teacher() AND EXISTS(SELECT 1 FROM public.classrooms WHERE id=_class_id AND teacher_id=auth.uid());
$$;
CREATE OR REPLACE FUNCTION public.enrolled_in_class(_class_id uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT EXISTS(SELECT 1 FROM public.classroom_members m JOIN public.classrooms c ON c.id=m.class_id
 WHERE m.class_id=_class_id AND m.student_id=auth.uid() AND c.status='published');
$$;
DROP POLICY "Teachers create classes" ON public.classrooms;
CREATE POLICY "Teachers create classes" ON public.classrooms FOR INSERT TO authenticated WITH CHECK(teacher_id=auth.uid() AND public.is_teacher());
DROP POLICY "Teachers update classes" ON public.classrooms;
CREATE POLICY "Teachers update classes" ON public.classrooms FOR UPDATE TO authenticated USING(public.owns_class(id)) WITH CHECK(teacher_id=auth.uid() AND public.is_teacher());
CREATE OR REPLACE FUNCTION public.join_classroom(_join_code text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE c public.classrooms; BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Log in to join a course'; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=auth.uid() AND account_type='student') THEN RAISE EXCEPTION 'Only student accounts can enroll'; END IF;
 SELECT * INTO c FROM public.classrooms WHERE join_code=upper(trim(_join_code)) AND status='published' AND enrollment_open;
 IF NOT FOUND THEN RAISE EXCEPTION 'Course code is invalid or enrollment is closed'; END IF;
 INSERT INTO public.classroom_members(class_id,student_id) VALUES(c.id,auth.uid()) ON CONFLICT DO NOTHING;
 RETURN c.id;
END $$;

ALTER TABLE public.classroom_materials ADD COLUMN folder text NOT NULL DEFAULT 'General' CHECK(char_length(folder) BETWEEN 1 AND 80);
GRANT UPDATE(title,folder) ON public.classroom_materials TO authenticated;
CREATE POLICY "Teachers organize files" ON public.classroom_materials FOR UPDATE TO authenticated
 USING(public.owns_class(class_id)) WITH CHECK(public.owns_class(class_id) AND teacher_id=auth.uid());

ALTER TABLE public.classroom_assignments ADD COLUMN material_id uuid REFERENCES public.classroom_materials(id) ON DELETE SET NULL;
GRANT UPDATE(material_id) ON public.classroom_assignments TO authenticated;
CREATE FUNCTION public.check_assignment_material() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN
 IF NEW.material_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM public.classroom_materials WHERE id=NEW.material_id AND class_id=NEW.class_id) THEN RAISE EXCEPTION 'Choose a resource from this course'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER check_assignment_material BEFORE INSERT OR UPDATE ON public.classroom_assignments FOR EACH ROW EXECUTE FUNCTION public.check_assignment_material();

CREATE TABLE public.classroom_announcements (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), class_id uuid NOT NULL REFERENCES public.classrooms(id) ON DELETE CASCADE,
 teacher_id uuid NOT NULL REFERENCES auth.users(id), title text NOT NULL CHECK(char_length(title) BETWEEN 3 AND 150),
 body text NOT NULL CHECK(char_length(body) BETWEEN 1 AND 15000), created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.classroom_announcements ENABLE ROW LEVEL SECURITY;
GRANT SELECT,INSERT,DELETE ON public.classroom_announcements TO authenticated;
CREATE POLICY "Course announcements visible to members" ON public.classroom_announcements FOR SELECT TO authenticated USING(public.owns_class(class_id) OR public.enrolled_in_class(class_id));
CREATE POLICY "Teachers publish announcements" ON public.classroom_announcements FOR INSERT TO authenticated WITH CHECK(public.owns_class(class_id) AND teacher_id=auth.uid());
CREATE POLICY "Teachers remove announcements" ON public.classroom_announcements FOR DELETE TO authenticated USING(public.owns_class(class_id));

CREATE TABLE public.teacher_posts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), author_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 author_name text NOT NULL CHECK(char_length(author_name) BETWEEN 1 AND 100), body text NOT NULL CHECK(char_length(body) BETWEEN 1 AND 5000),
 topic text NOT NULL DEFAULT 'Discussion' CHECK(topic IN ('Discussion','Resources','Teaching wins','Questions')),
 file_path text, file_name text, created_at timestamptz NOT NULL DEFAULT now(),
 CHECK((file_path IS NULL AND file_name IS NULL) OR (file_path IS NOT NULL AND file_name IS NOT NULL AND split_part(file_path,'/',1)=author_id::text))
);
CREATE TABLE public.teacher_replies (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), post_id uuid NOT NULL REFERENCES public.teacher_posts(id) ON DELETE CASCADE,
 author_id uuid NOT NULL REFERENCES auth.users(id), author_name text NOT NULL CHECK(char_length(author_name) BETWEEN 1 AND 100),
 body text NOT NULL CHECK(char_length(body) BETWEEN 1 AND 2000), created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.teacher_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_replies ENABLE ROW LEVEL SECURITY;
GRANT SELECT,INSERT,DELETE ON public.teacher_posts,public.teacher_replies TO authenticated;
CREATE POLICY "Teacher lounge readable only by teachers" ON public.teacher_posts FOR SELECT TO authenticated USING(public.is_teacher());
CREATE POLICY "Teachers post as themselves" ON public.teacher_posts FOR INSERT TO authenticated WITH CHECK(public.is_teacher() AND author_id=auth.uid());
CREATE POLICY "Teachers delete own posts" ON public.teacher_posts FOR DELETE TO authenticated USING(public.is_teacher() AND author_id=auth.uid());
CREATE POLICY "Teacher replies readable only by teachers" ON public.teacher_replies FOR SELECT TO authenticated USING(public.is_teacher());
CREATE POLICY "Teachers reply as themselves" ON public.teacher_replies FOR INSERT TO authenticated WITH CHECK(public.is_teacher() AND author_id=auth.uid());
CREATE POLICY "Teachers delete own replies" ON public.teacher_replies FOR DELETE TO authenticated USING(public.is_teacher() AND author_id=auth.uid());
INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types) VALUES('teacher-social','teacher-social',false,15728640,
 ARRAY['application/pdf','image/png','image/jpeg','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document']);
CREATE POLICY "Teachers upload lounge attachments" ON storage.objects FOR INSERT TO authenticated WITH CHECK(bucket_id='teacher-social' AND public.is_teacher() AND split_part(name,'/',1)=auth.uid()::text);
CREATE POLICY "Teachers read lounge attachments" ON storage.objects FOR SELECT TO authenticated USING(bucket_id='teacher-social' AND public.is_teacher());
CREATE POLICY "Teachers remove own lounge attachments" ON storage.objects FOR DELETE TO authenticated USING(bucket_id='teacher-social' AND public.is_teacher() AND split_part(name,'/',1)=auth.uid()::text);

CREATE TABLE public.teacher_ai_drafts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), teacher_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 class_id uuid NOT NULL REFERENCES public.classrooms(id) ON DELETE CASCADE,
 kind text NOT NULL CHECK(kind IN ('exam','announcement','sort')),
 title text NOT NULL CHECK(char_length(title) BETWEEN 3 AND 150), content jsonb NOT NULL,
 published_at timestamptz, published_id uuid, created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.teacher_ai_drafts ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.teacher_ai_drafts TO authenticated;
CREATE POLICY "Teachers read own private drafts and answer keys" ON public.teacher_ai_drafts FOR SELECT TO authenticated USING(teacher_id=auth.uid() AND public.owns_class(class_id));
GRANT ALL ON public.teacher_ai_drafts TO service_role;
-- Publish the exact reviewed stored draft, once, in a single transaction. No model-triggered writes.
CREATE FUNCTION public.publish_teacher_draft(_draft_id uuid,_due_at timestamptz DEFAULT NULL) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.teacher_ai_drafts; result_id uuid; item jsonb; body_text text; n integer:=0; BEGIN
 SELECT * INTO d FROM public.teacher_ai_drafts WHERE id=_draft_id FOR UPDATE;
 IF NOT FOUND OR d.teacher_id<>auth.uid() OR NOT public.owns_class(d.class_id) THEN RAISE EXCEPTION 'Teacher access required'; END IF;
 IF d.published_at IS NOT NULL THEN RETURN d.published_id; END IF;
 IF d.kind='exam' THEN
  body_text:=coalesce(d.content->>'instructions','')||E'\n\n';
  FOR item IN SELECT value FROM jsonb_array_elements(d.content->'questions') LOOP
   n:=n+1;
   body_text:=body_text||n||'. '||coalesce(item->>'passage','')||E'\n'||(item->>'prompt')||E'\nA. '||(item->'options'->>0)||E'\nB. '||(item->'options'->>1)||E'\nC. '||(item->'options'->>2)||E'\nD. '||(item->'options'->>3)||E'\n\n';
  END LOOP;
  INSERT INTO public.classroom_assignments(class_id,teacher_id,title,instructions,due_at,points)
  VALUES(d.class_id,auth.uid(),d.title,body_text,_due_at,100) RETURNING id INTO result_id;
 ELSIF d.kind='announcement' THEN
  INSERT INTO public.classroom_announcements(class_id,teacher_id,title,body) VALUES(d.class_id,auth.uid(),d.title,d.content->>'body') RETURNING id INTO result_id;
 ELSE
  FOR item IN SELECT value FROM jsonb_array_elements(d.content->'files') LOOP
   UPDATE public.classroom_materials SET title=item->>'title',folder=item->>'folder' WHERE id=(item->>'id')::uuid AND class_id=d.class_id AND teacher_id=auth.uid();
   IF NOT FOUND THEN RAISE EXCEPTION 'A file in this draft is no longer available'; END IF;
  END LOOP;
  result_id:=d.id;
 END IF;
 UPDATE public.teacher_ai_drafts SET published_at=now(),published_id=result_id WHERE id=d.id;
 RETURN result_id;
END $$;
REVOKE ALL ON FUNCTION public.publish_teacher_draft(uuid,timestamptz) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.publish_teacher_draft(uuid,timestamptz) TO authenticated;
CREATE INDEX ON public.teacher_ai_drafts(teacher_id,class_id,created_at DESC);
CREATE INDEX ON public.teacher_posts(created_at DESC);
CREATE INDEX ON public.teacher_replies(post_id,created_at);
CREATE INDEX ON public.classroom_announcements(class_id,created_at DESC);
