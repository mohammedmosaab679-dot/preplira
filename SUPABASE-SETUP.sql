-- Fresh projects only. Existing projects: apply new migrations separately.

-- 0000_create_profiles_table
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 0001_add_credits_and_rewards
ALTER TABLE public.profiles ADD COLUMN credits integer NOT NULL DEFAULT 0;

CREATE TABLE public.user_rewards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reward_key text NOT NULL,
  unlocked_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, reward_key)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_rewards TO authenticated;
GRANT ALL ON public.user_rewards TO service_role;

ALTER TABLE public.user_rewards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own rewards"
  ON public.user_rewards FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own rewards"
  ON public.user_rewards FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- 0002_add_country_and_leaderboard_policy
ALTER TABLE public.profiles ADD COLUMN country text;

-- Leaderboard reads: anyone (including signed-out visitors) can view the
-- public ranking fields. Profiles only hold display_name, avatar_url,
-- credits, and country — no sensitive data.
CREATE POLICY "Anyone can view profiles for leaderboard"
  ON public.profiles FOR SELECT TO anon
  USING (true);

GRANT SELECT ON public.profiles TO anon;

-- 0003_create_challenges
CREATE TABLE public.challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id integer NOT NULL,
  creator_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  creator_name text NOT NULL DEFAULT 'Player',
  creator_score integer NOT NULL,
  creator_seconds integer NOT NULL,
  opponent_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  opponent_name text,
  opponent_score integer,
  opponent_seconds integer,
  winner_id uuid,
  reward integer NOT NULL DEFAULT 50,
  status text NOT NULL DEFAULT 'open',
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
GRANT SELECT ON public.challenges TO anon;
GRANT SELECT, INSERT ON public.challenges TO authenticated;
GRANT ALL ON public.challenges TO service_role;
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view challenges" ON public.challenges FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Users create own challenges" ON public.challenges FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = creator_id AND status = 'open' AND opponent_id IS NULL AND winner_id IS NULL AND reward = 50);

CREATE OR REPLACE FUNCTION public.submit_challenge_result(_challenge_id uuid, _score integer, _seconds integer, _name text)
RETURNS public.challenges
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  c public.challenges;
  w uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Not signed in'; END IF;
  SELECT * INTO c FROM public.challenges WHERE id = _challenge_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Challenge not found'; END IF;
  IF c.status <> 'open' THEN RAISE EXCEPTION 'Challenge already finished'; END IF;
  IF c.creator_id = auth.uid() THEN RAISE EXCEPTION 'You cannot face your own challenge'; END IF;
  IF _score < 0 OR _score > 20 OR _seconds < 0 THEN RAISE EXCEPTION 'Invalid result'; END IF;

  IF _score > c.creator_score OR (_score = c.creator_score AND _seconds < c.creator_seconds) THEN
    w := auth.uid();
  ELSIF _score = c.creator_score AND _seconds = c.creator_seconds THEN
    w := NULL;
  ELSE
    w := c.creator_id;
  END IF;

  UPDATE public.challenges SET
    opponent_id = auth.uid(), opponent_name = left(coalesce(_name, 'Friend'), 60),
    opponent_score = _score, opponent_seconds = _seconds,
    winner_id = w, status = 'done', completed_at = now()
  WHERE id = _challenge_id RETURNING * INTO c;

  IF w IS NOT NULL THEN
    UPDATE public.profiles SET credits = credits + c.reward WHERE id = w;
  ELSE
    UPDATE public.profiles SET credits = credits + c.reward / 2 WHERE id IN (c.creator_id, auth.uid());
  END IF;
  RETURN c;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.submit_challenge_result(uuid, integer, integer, text) FROM anon, public;
GRANT EXECUTE ON FUNCTION public.submit_challenge_result(uuid, integer, integer, text) TO authenticated;

-- 0004_hardening_progress_and_ai
-- Security hardening and account-backed study progress.

-- Users may edit profile presentation fields, but never their own credit balance.
REVOKE UPDATE ON public.profiles FROM authenticated;
GRANT UPDATE (display_name, avatar_url, country, updated_at) ON public.profiles TO authenticated;
CREATE POLICY "Authenticated can view profiles for leaderboard" ON public.profiles FOR SELECT TO authenticated USING (true);

-- Reward unlocks are derived from credits by trusted server code.
REVOKE INSERT, UPDATE, DELETE ON public.user_rewards FROM authenticated;

CREATE TABLE public.study_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  source text NOT NULL,
  items jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX study_results_user_created_idx ON public.study_results (user_id, created_at DESC);
GRANT SELECT, INSERT ON public.study_results TO authenticated;
GRANT ALL ON public.study_results TO service_role;
ALTER TABLE public.study_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own study results" ON public.study_results FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own study results" ON public.study_results FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.ai_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  feature text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ai_requests_user_created_idx ON public.ai_requests (user_id, created_at DESC);
GRANT ALL ON public.ai_requests TO service_role;
ALTER TABLE public.ai_requests ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.consume_ai_quota(_user_id uuid, _feature text, _hourly_limit integer, _daily_limit integer)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  hourly_count integer;
  daily_count integer;
BEGIN
  IF _hourly_limit < 1 OR _hourly_limit > 100 OR _daily_limit < _hourly_limit OR _daily_limit > 1000 THEN
    RAISE EXCEPTION 'Invalid quota';
  END IF;
  IF length(_feature) < 1 OR length(_feature) > 80 THEN RAISE EXCEPTION 'Invalid feature'; END IF;

  -- Serialize quota checks per user so parallel requests cannot race past the limit.
  PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text, 0));

  SELECT count(*) INTO hourly_count FROM public.ai_requests
    WHERE user_id = _user_id AND created_at >= now() - interval '1 hour';
  SELECT count(*) INTO daily_count FROM public.ai_requests
    WHERE user_id = _user_id AND created_at >= now() - interval '24 hours';

  IF hourly_count >= _hourly_limit OR daily_count >= _daily_limit THEN
    RETURN false;
  END IF;

  INSERT INTO public.ai_requests (user_id, feature) VALUES (_user_id, left(_feature, 80));
  RETURN true;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.consume_ai_quota(uuid, text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_ai_quota(uuid, text, integer, integer) TO service_role;

CREATE TABLE public.practice_awards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  attempt_id text NOT NULL,
  points integer NOT NULL CHECK (points BETWEEN 0 AND 300),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, attempt_id)
);
GRANT ALL ON public.practice_awards TO service_role;
ALTER TABLE public.practice_awards ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.award_practice_credits(_user_id uuid, _attempt_id text, _points integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_credits integer;
  awarded_today integer;
  allowed_points integer;
BEGIN
  IF _points < 0 OR _points > 300 THEN RAISE EXCEPTION 'Invalid award'; END IF;
  IF length(_attempt_id) < 8 OR length(_attempt_id) > 120 THEN RAISE EXCEPTION 'Invalid attempt id'; END IF;

  -- Serialize awards per user so simultaneous submissions cannot exceed the rolling cap.
  PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text, 1));

  SELECT coalesce(sum(points), 0) INTO awarded_today
  FROM public.practice_awards
  WHERE user_id = _user_id AND created_at >= now() - interval '24 hours';

  allowed_points := greatest(0, least(_points, 500 - awarded_today));

  INSERT INTO public.practice_awards (user_id, attempt_id, points)
  VALUES (_user_id, _attempt_id, allowed_points)
  ON CONFLICT (user_id, attempt_id) DO NOTHING;

  IF FOUND AND allowed_points > 0 THEN
    UPDATE public.profiles SET credits = credits + allowed_points, updated_at = now() WHERE id = _user_id;
  END IF;

  SELECT credits INTO current_credits FROM public.profiles WHERE id = _user_id;
  RETURN coalesce(current_credits, 0);
END;
$$;
REVOKE EXECUTE ON FUNCTION public.award_practice_credits(uuid, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.award_practice_credits(uuid, text, integer) TO service_role;

-- Challenge rows may only be created/completed by trusted server code.
REVOKE INSERT ON public.challenges FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.submit_challenge_result(uuid, integer, integer, text) FROM authenticated;

CREATE OR REPLACE FUNCTION public.complete_challenge(
  _challenge_id uuid,
  _opponent_id uuid,
  _name text,
  _score integer,
  _seconds integer
)
RETURNS public.challenges
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  c public.challenges;
  w uuid;
BEGIN
  SELECT * INTO c FROM public.challenges WHERE id = _challenge_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Challenge not found'; END IF;
  IF c.status <> 'open' THEN RAISE EXCEPTION 'Challenge already finished'; END IF;
  IF c.creator_id = _opponent_id THEN RAISE EXCEPTION 'You cannot face your own challenge'; END IF;
  IF _score < 0 OR _score > 6 OR _seconds < 0 OR _seconds > 7200 THEN RAISE EXCEPTION 'Invalid result'; END IF;

  -- Time is shown for fun, but never decides the winner because client clocks are not authoritative.
  IF _score > c.creator_score THEN
    w := _opponent_id;
  ELSIF _score = c.creator_score THEN
    w := NULL;
  ELSE
    w := c.creator_id;
  END IF;

  UPDATE public.challenges SET
    opponent_id = _opponent_id,
    opponent_name = left(coalesce(_name, 'Friend'), 60),
    opponent_score = _score,
    opponent_seconds = _seconds,
    winner_id = w,
    status = 'done',
    completed_at = now()
  WHERE id = _challenge_id RETURNING * INTO c;

  IF w IS NOT NULL THEN
    UPDATE public.profiles SET credits = credits + c.reward, updated_at = now() WHERE id = w;
  ELSE
    UPDATE public.profiles SET credits = credits + c.reward / 2, updated_at = now() WHERE id IN (c.creator_id, _opponent_id);
  END IF;
  RETURN c;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.complete_challenge(uuid, uuid, text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_challenge(uuid, uuid, text, integer, integer) TO service_role;

-- Capture country during email sign-up when supplied in user metadata.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url, country)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url',
    NULLIF(trim(new.raw_user_meta_data->>'country'), '')
  );
  RETURN new;
END;
$$;


-- 0005_classrooms_and_pro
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


-- 0006_pro_library
-- Private premium content: never send the body to Standard accounts.
CREATE TABLE IF NOT EXISTS public.pro_library (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  kind text NOT NULL CHECK(kind IN ('past-paper-guide','exam-focus')),
  summary text NOT NULL,
  body text NOT NULL,
  source_url text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.pro_library ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.pro_library TO authenticated;
CREATE OR REPLACE FUNCTION public.has_active_pro() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
  SELECT EXISTS(SELECT 1 FROM public.pro_subscriptions s WHERE s.user_id=auth.uid()
    AND s.status IN ('active','trialing') AND s.current_period_end>now());
$$;
REVOKE ALL ON FUNCTION public.has_active_pro() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.has_active_pro() TO authenticated;
CREATE POLICY "Only paying subscribers read premium lessons" ON public.pro_library
FOR SELECT TO authenticated USING(public.has_active_pro());
GRANT ALL ON public.pro_library TO service_role;

-- Original commentary / strategy, not College Board test text. Links point to official public materials.
INSERT INTO public.pro_library(slug,title,kind,summary,body,source_url) VALUES
('rhetorical-synthesis-guide','Released-paper study guide: rhetorical synthesis','past-paper-guide',
 'A step-by-step framework for approaching synthesis questions in officially released practice materials.',
 '1. Identify the task verb (introduce, compare, emphasize, describe). 2. Ignore notes that do not serve that task. 3. Choose the answer that combines only relevant notes and a clear relationship. 4. Reject options that state true but off-target details. 5. Review every mistake by identifying the exact instruction it failed to follow. This is original commentary; open official resources separately.',
 'https://satsuite.collegeboard.org/practice'),
('transitions-guide','Released-paper study guide: transitions','past-paper-guide',
 'How to classify contrast, addition, sequence, cause and illustration before looking at choices.',
 'Label the logical connection before reading the answers: do the ideas add information, oppose each other, explain a result, or give an example? Then compare the candidate transitions against that relationship. Signal words such as however and nevertheless indicate contrast; therefore and consequently indicate an outcome. The most common trap is a transition whose dictionary meaning is valid but whose logical relation is wrong.',
 'https://satsuite.collegeboard.org/practice'),
('grammar-guide','Released-paper study guide: sentence boundaries','past-paper-guide',
 'Separate independent clauses, dependent clauses, and nonessential information efficiently.',
 'First find each main subject and finite verb. If both sides of a boundary can stand alone, use a semicolon, period, or comma plus a coordinating conjunction. A comma by itself creates a comma splice. If one side is a modifier or dependent clause, the punctuation pattern changes. Read the entire sentence after inserting the option; punctuation must match the actual clauses.',
 'https://satsuite.collegeboard.org/practice'),
('evidence-guide','Released-paper study guide: command of evidence','past-paper-guide',
 'Track exactly what the text establishes versus what tempting distractors assume.',
 'Underline the conclusion you are testing. For a graph or study, identify the independent and dependent variables, units, and comparison group. Reject answers that add a causal claim when the text states only association. Strong choices often restate the exact evidence in narrower language rather than making a more exciting claim.',
 'https://satsuite.collegeboard.org/practice'),
('rw-focus','Study-focus outlook: Reading & Writing','exam-focus',
 'A skills-first readiness checklist—not a prediction of unreleased SAT questions.',
 'Prioritize consistently tested domains: Information and Ideas, Craft and Structure, Expression of Ideas, and Standard English Conventions. For the next two study sessions, complete sentence boundaries and transitions drills; then interleave evidence and word-in-context questions. Keep an error log of rule, mistake, and corrected reasoning. This outlook is a general preparation recommendation and does not claim knowledge of any future test.',NULL),
('math-focus','Study-focus outlook: Math','exam-focus',
 'A practical math skill rotation for the coming study week, not test-specific forecasting.',
 'Rotate linear equations/systems, nonlinear expressions/functions, problem solving with rates and percentages, and geometry including right triangles. Practice both multiple-choice and student-produced-response formats. Always verify units, evaluate whether an answer is reasonable, and use the calculator only when it provides an advantage. No one can verify unreleased test topics or item frequencies.',NULL)
ON CONFLICT(slug) DO NOTHING;


-- 0007_tutor_network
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


-- 0008_teachers_hub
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


-- 0009_teacher_social_planner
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


-- 0010_student_hub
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


-- 0011_competitive_practice
-- Competitive sessions and credits are controlled by trusted server functions.
ALTER TABLE public.profiles ADD COLUMN lifetime_credits integer NOT NULL DEFAULT 0;
UPDATE public.profiles SET lifetime_credits=greatest(credits,0);
CREATE FUNCTION public.track_lifetime_credits() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$
BEGIN NEW.lifetime_credits:=OLD.lifetime_credits+greatest(0,NEW.credits-OLD.credits);RETURN NEW;END $$;
CREATE TRIGGER track_lifetime_credits BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.track_lifetime_credits();
REVOKE INSERT,DELETE ON public.profiles FROM authenticated;

CREATE TABLE public.competition_rooms (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),host_id uuid NOT NULL REFERENCES auth.users(id),
 mode text NOT NULL CHECK(mode IN ('full','rain')),solo boolean NOT NULL,join_code text NOT NULL UNIQUE,
 status text NOT NULL DEFAULT 'lobby' CHECK(status IN ('lobby','active','finished','cancelled')),
 starts_at timestamptz,ends_at timestamptz,created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.competition_papers(room_id uuid PRIMARY KEY REFERENCES public.competition_rooms(id) ON DELETE CASCADE,questions jsonb NOT NULL);
CREATE TABLE public.competition_players (
 room_id uuid NOT NULL REFERENCES public.competition_rooms(id) ON DELETE CASCADE,user_id uuid NOT NULL REFERENCES auth.users(id),
 display_name text NOT NULL,ready boolean NOT NULL DEFAULT false,answers jsonb NOT NULL DEFAULT '{}',
 correct integer NOT NULL DEFAULT 0,answered integer NOT NULL DEFAULT 0,next_index integer NOT NULL DEFAULT 0,
 finished_at timestamptz,credits_awarded integer NOT NULL DEFAULT 0,bonus_settled boolean NOT NULL DEFAULT false,joined_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(room_id,user_id)
);
ALTER TABLE public.competition_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competition_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.competition_players ENABLE ROW LEVEL SECURITY;
GRANT ALL ON public.competition_rooms,public.competition_papers,public.competition_players TO service_role;
CREATE INDEX ON public.competition_players(user_id,joined_at DESC);

CREATE FUNCTION public.create_competition_room(_user_id uuid,_mode text,_solo boolean,_join_code text,_questions jsonb) RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE room_id uuid;BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=_user_id AND account_type='student') THEN RAISE EXCEPTION 'Student account required';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text,3));
 IF (SELECT count(*) FROM public.competition_players WHERE user_id=_user_id AND joined_at>now()-interval '24 hours')>=10 THEN RAISE EXCEPTION 'You can enter up to 10 competitive sessions per day';END IF;
 IF _mode NOT IN ('full','rain') OR jsonb_typeof(_questions)<>'array' OR jsonb_array_length(_questions)<1 OR (_mode='full' AND jsonb_array_length(_questions)<>98) THEN RAISE EXCEPTION 'Invalid paper';END IF;
 INSERT INTO public.competition_rooms(host_id,mode,solo,join_code) VALUES(_user_id,_mode,_solo,_join_code) RETURNING id INTO room_id;
 INSERT INTO public.competition_papers VALUES(room_id,_questions);
 INSERT INTO public.competition_players(room_id,user_id,display_name,ready) SELECT room_id,_user_id,left(coalesce(nullif(display_name,''),'Student'),60),_solo FROM public.profiles WHERE id=_user_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found';END IF;
 IF _solo THEN UPDATE public.competition_rooms SET status='active',starts_at=now()+interval '5 seconds',ends_at=now()+interval '5 seconds'+CASE WHEN _mode='rain' THEN interval '10 minutes' ELSE interval '144 minutes' END WHERE id=room_id;END IF;
 RETURN room_id;
END $$;
CREATE FUNCTION public.join_competition_room(_user_id uuid,_join_code text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=_user_id AND account_type='student') THEN RAISE EXCEPTION 'Student account required';END IF;
 SELECT * INTO r FROM public.competition_rooms WHERE join_code=upper(trim(_join_code)) FOR UPDATE;
 IF NOT FOUND OR r.solo OR r.created_at<now()-interval '24 hours' THEN RAISE EXCEPTION 'Room code is invalid or expired';END IF;
 IF EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id) THEN RETURN r.id;END IF;
 IF r.status<>'lobby' OR (SELECT count(*) FROM public.competition_players WHERE room_id=r.id)>=2 THEN RAISE EXCEPTION 'This room has started or is full';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text,3));
 IF (SELECT count(*) FROM public.competition_players WHERE user_id=_user_id AND joined_at>now()-interval '24 hours')>=10 THEN RAISE EXCEPTION 'Daily session limit reached';END IF;
 INSERT INTO public.competition_players(room_id,user_id,display_name) SELECT r.id,_user_id,left(coalesce(nullif(display_name,''),'Student'),60) FROM public.profiles WHERE id=_user_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found';END IF;
 RETURN r.id;
END $$;
CREATE FUNCTION public.ready_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 PERFORM 1 FROM public.competition_rooms WHERE id=_room_id AND status='lobby' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Room is no longer waiting';END IF;
 UPDATE public.competition_players SET ready=true WHERE room_id=_room_id AND user_id=_user_id;
 IF NOT FOUND THEN RAISE EXCEPTION 'Join this room first';END IF;
END $$;
CREATE FUNCTION public.start_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.host_id<>_user_id OR r.status<>'lobby' THEN RAISE EXCEPTION 'Only the host can start a waiting room';END IF;
 IF (SELECT count(*) FROM public.competition_players WHERE room_id=r.id AND ready)=2 THEN
 UPDATE public.competition_rooms SET status='active',starts_at=now()+interval '5 seconds',ends_at=now()+interval '5 seconds'+CASE WHEN mode='rain' THEN interval '10 minutes' ELSE interval '144 minutes' END WHERE id=r.id;
 ELSE RAISE EXCEPTION 'Both players must join and be ready';END IF;
END $$;
CREATE FUNCTION public.save_competition_answer(_user_id uuid,_room_id uuid,_index integer,_picked text,_correct boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;p public.competition_players;elapsed numeric;allowed_from integer;allowed_count integer;previous_correct integer;total integer;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.status<>'active' OR now()<r.starts_at OR now()>=r.ends_at THEN RAISE EXCEPTION 'This answer arrived outside the session timer';END IF;
 SELECT * INTO p FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id FOR UPDATE;
 IF NOT FOUND OR p.finished_at IS NOT NULL THEN RAISE EXCEPTION 'This player cannot submit answers';END IF;
 SELECT jsonb_array_length(questions) INTO total FROM public.competition_papers WHERE room_id=r.id;
 IF _index<0 OR _index>=total OR char_length(_picked)>100 THEN RAISE EXCEPTION 'Invalid answer';END IF;
 IF r.mode='rain' THEN
  IF _index<>p.next_index THEN RAISE EXCEPTION 'Answer the next question only';END IF;
 ELSE
  elapsed:=extract(epoch FROM now()-r.starts_at);
  IF elapsed<1920 THEN allowed_from:=0;allowed_count:=27;
  ELSIF elapsed<3840 THEN allowed_from:=27;allowed_count:=27;
  ELSIF elapsed<4440 THEN RAISE EXCEPTION 'The exam is on break';
  ELSIF elapsed<6540 THEN allowed_from:=54;allowed_count:=22;
  ELSE allowed_from:=76;allowed_count:=22;END IF;
  IF _index<allowed_from OR _index>=allowed_from+allowed_count THEN RAISE EXCEPTION 'That module is closed';END IF;
 END IF;
 previous_correct:=CASE WHEN coalesce((p.answers->_index::text->>'correct')::boolean,false) THEN 1 ELSE 0 END;
 UPDATE public.competition_players SET answers=jsonb_set(answers,ARRAY[_index::text],jsonb_build_object('picked',_picked,'correct',_correct),true),
 correct=correct+CASE WHEN _correct THEN 1 ELSE 0 END-previous_correct,
 answered=answered+CASE WHEN answers ? _index::text THEN 0 ELSE 1 END,
 next_index=CASE WHEN r.mode='rain' THEN next_index+1 ELSE next_index END WHERE room_id=r.id AND user_id=_user_id;
END $$;
CREATE FUNCTION public.finish_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;p public.competition_players;entry public.competition_players;before_credits integer;after_credits integer;points integer;best integer;winners integer;bonus integer;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.status NOT IN ('active','finished') OR now()<r.starts_at THEN RAISE EXCEPTION 'Session has not started';END IF;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id) THEN RAISE EXCEPTION 'Join this room first';END IF;
 -- All credit locks are taken in a stable order, including when both friends finish together.
 FOR entry IN SELECT * FROM public.competition_players WHERE room_id=r.id ORDER BY user_id LOOP PERFORM pg_advisory_xact_lock(hashtextextended(entry.user_id::text,1));END LOOP;
 UPDATE public.competition_players SET finished_at=now() WHERE room_id=r.id AND finished_at IS NULL AND (user_id=_user_id OR now()>=r.ends_at);
 FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND finished_at IS NOT NULL LOOP
  points:=least(CASE WHEN r.mode='rain' THEN 150 ELSE 300 END,p.correct*CASE WHEN r.mode='rain' THEN 5 ELSE 10 END);
  SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
  SELECT public.award_practice_credits(p.user_id,'arena-base:'||r.id::text,points) INTO after_credits;
  UPDATE public.competition_players SET credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND finished_at IS NULL) THEN
  SELECT max(correct) INTO best FROM public.competition_players WHERE room_id=r.id;
  SELECT count(*) INTO winners FROM public.competition_players WHERE room_id=r.id AND correct=best;
  FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND NOT bonus_settled LOOP
   bonus:=CASE WHEN r.solo OR best<=0 OR p.correct<>best THEN 0 ELSE (CASE WHEN r.mode='rain' THEN 20 ELSE 40 END)/winners END;
   SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
   SELECT public.award_practice_credits(p.user_id,'arena-bonus:'||r.id::text,bonus) INTO after_credits;
   UPDATE public.competition_players SET bonus_settled=true,credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
  END LOOP;
  UPDATE public.competition_rooms SET status='finished' WHERE id=r.id;
 END IF;
END $$;
REVOKE ALL ON FUNCTION public.create_competition_room(uuid,text,boolean,text,jsonb),public.join_competition_room(uuid,text),public.ready_competition(uuid,uuid),public.start_competition(uuid,uuid),public.save_competition_answer(uuid,uuid,integer,text,boolean),public.finish_competition(uuid,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.create_competition_room(uuid,text,boolean,text,jsonb),public.join_competition_room(uuid,text),public.ready_competition(uuid,uuid),public.start_competition(uuid,uuid),public.save_competition_answer(uuid,uuid,integer,text,boolean),public.finish_competition(uuid,uuid) TO service_role;


-- 0012_credit_rewards
CREATE TABLE public.credit_rewards (
 key text PRIMARY KEY,name text NOT NULL,cost integer NOT NULL CHECK(cost>=1000),description text NOT NULL,
 kind text NOT NULL CHECK(kind IN ('pack','frame')),content text NOT NULL
);
CREATE TABLE public.reward_redemptions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 reward_key text NOT NULL REFERENCES public.credit_rewards(key),cost integer NOT NULL,redeemed_at timestamptz NOT NULL DEFAULT now(),UNIQUE(user_id,reward_key)
);
ALTER TABLE public.credit_rewards ENABLE ROW LEVEL SECURITY;ALTER TABLE public.reward_redemptions ENABLE ROW LEVEL SECURITY;
GRANT SELECT(key,name,cost,description,kind) ON public.credit_rewards TO authenticated;
CREATE POLICY "Signed-in users browse reward metadata" ON public.credit_rewards FOR SELECT TO authenticated USING(true);
GRANT SELECT ON public.reward_redemptions TO authenticated;
CREATE POLICY "Users read own redemptions" ON public.reward_redemptions FOR SELECT TO authenticated USING(user_id=auth.uid());
GRANT ALL ON public.credit_rewards,public.reward_redemptions TO service_role;
ALTER TABLE public.profiles ADD COLUMN profile_frame text REFERENCES public.credit_rewards(key);
INSERT INTO public.credit_rewards VALUES
('grammar-rescue','Grammar Rescue Kit',1000,'A printable original grammar reference, error checklist, and worked examples.','pack',$pack$# Grammar Rescue Kit

## Boundaries
Find every subject and main verb. Join two complete clauses with a period, a semicolon, or a comma plus a coordinating conjunction. A comma alone cannot join two complete clauses.
Example: The experiment ended; the researchers recorded the results.

## Agreement
Cross out interrupting phrases and match the verb to the head noun.
Example: The collection of old maps reveals a changing coastline. Collection is singular.

## Modifiers
Place the person or thing being described next to its description.
Example: Examining the sample, the scientist noticed an unusual pattern.

## Transitions
Label the relationship before reading the options: contrast, result, example, addition, or sequence. Prove it from both sentences.

## Your error checklist
- Find the clause skeleton.
- Name the exact rule.
- Eliminate an option for a reason.
- Write one rule in your own words after reviewing a mistake.
$pack$),
('math-field-guide','Math Formula Field Guide',1200,'An original formula sheet, Desmos workflow, and common-error checks.','pack',$pack$# Math Formula Field Guide

## Algebra
Slope = change in y / change in x. A linear function can be written y = mx + b. For a system, substitution and elimination should produce a pair satisfying both original equations.
Example: 2x + 3 = 11 gives x = 4. Substitute to check: 8 + 3 = 11.

## Advanced Math
For ax² + bx + c = 0, use factoring, completing the square, or x = (-b ± sqrt(b² - 4ac))/(2a). The discriminant determines the number of real roots. Check domain restrictions after simplifying rational expressions.

## Data
Percent change = (new - original) / original × 100. Keep the original value in the denominator. Distinguish association from causation.

## Geometry
Circle area = πr². Circumference = 2πr. Right triangles satisfy a² + b² = c². Keep radians and degrees consistent.

## Calculator routine
Predict what a graph should look like. Label variables. Graph both sides when useful, inspect intersections, and verify a candidate solution in the original problem.
$pack$),
('seven-day-sprint','7-Day Sprint Planner',1500,'A printable week of targeted practice, timed work, and error review.','pack',$pack$# Your 7-Day Sprint

Day 1: Take a diagnostic. Record two skills that caused repeated mistakes.
Day 2: Learn one rule for the first weak skill; explain five examples aloud.
Day 3: Practice the second weak skill and write an elimination reason for each option.
Day 4: Mix both skills under a short timer. Revisit all uncertain answers.
Day 5: Complete a timed section and identify where time was lost.
Day 6: Redo missed questions without the solutions. Write a rule for each miss.
Day 7: Review your progress, rest, and plan the next two focus skills.

Daily tracker: Minutes ___ | Correct / attempted ___ | Uncertain ___ | Next useful rule ___
$pack$),
('exam-day-kit','Exam-Day Toolkit',2000,'A focus routine, timing checklist, and printable scratch-work template.','pack',$pack$# Exam-Day Toolkit

## Before the sitting
Check your device, approved testing setup, required identification, arrival plan, and official instructions. Use College Board's current checklist for actual test-day requirements.

## During a module
Read the task. Predict a method. Solve. Check units and the selected answer. If stuck, flag it and move forward while the module is still open.

## Scratch-work template
Question ___ | Given ___ | Find ___ | Method ___ | Check ___

## Reset routine
Relax your shoulders. Take one slow breath. Start the next question without replaying the last one.

This is original preparation guidance, not an official College Board document or a score guarantee.
$pack$),
('champion-frame','Champion Profile Frame',2500,'Equip a gold champion frame around your avatar on the credit leaderboard.','frame','Champion frame unlocked. Equip this reward to display its gold border on the rankings.'),
('thirty-day-builder','30-Day Score Builder',3000,'A printable four-week study system with review and accountability trackers.','pack',$pack$# 30-Day Score Builder

Week 1: Diagnose, choose two focus skills, and learn the methods behind them. Use short untimed sets and explain every answer.
Week 2: Mix the focus skills with familiar topics. Track confident answers separately from guesses. Return to misses after one, three, and seven days.
Week 3: Add timed modules and pacing reviews. Practice choosing when to flag and return. Review calculator use, units, and passage evidence.
Week 4: Take a full practice sitting, review recurring mistakes, and reduce avoidable errors. In the final days, prioritize sleep, setup, and light recall.
Days 29–30: Audit your error log and plan the next month from actual performance.

Daily record: Date ___ | Focus ___ | Minutes ___ | Evidence of improvement ___ | Next step ___
Weekly record: Most repeated error ___ | Rule I can now explain ___ | Practice to repeat ___
$pack$);

CREATE FUNCTION public.redeem_credit_reward(_key text) RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE reward public.credit_rewards;balance integer;BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.account_roles WHERE user_id=auth.uid() AND account_type='student') THEN RAISE EXCEPTION 'Student account required';END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(auth.uid()::text,1));
 SELECT credits INTO balance FROM public.profiles WHERE id=auth.uid() FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Profile not found';END IF;
 SELECT * INTO reward FROM public.credit_rewards WHERE key=_key;
 IF NOT FOUND THEN RAISE EXCEPTION 'Reward not found';END IF;
 IF EXISTS(SELECT 1 FROM public.reward_redemptions WHERE user_id=auth.uid() AND reward_key=_key) THEN RETURN balance;END IF;
 IF balance<reward.cost THEN RAISE EXCEPTION 'Not enough credits';END IF;
 INSERT INTO public.reward_redemptions(user_id,reward_key,cost) VALUES(auth.uid(),_key,reward.cost);
 UPDATE public.profiles SET credits=credits-reward.cost,updated_at=now() WHERE id=auth.uid() RETURNING credits INTO balance;
 RETURN balance;
END $$;
CREATE FUNCTION public.open_credit_reward(_key text) RETURNS text LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.reward_redemptions WHERE user_id=auth.uid() AND reward_key=_key) THEN RAISE EXCEPTION 'Redeem this reward first';END IF;
 RETURN (SELECT content FROM public.credit_rewards WHERE key=_key);
END $$;
CREATE FUNCTION public.equip_credit_frame(_key text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.reward_redemptions x JOIN public.credit_rewards r ON r.key=x.reward_key WHERE x.user_id=auth.uid() AND r.key=_key AND r.kind='frame') THEN RAISE EXCEPTION 'Redeem this frame first';END IF;
 UPDATE public.profiles SET profile_frame=_key WHERE id=auth.uid();
END $$;
CREATE FUNCTION public.student_credit_leaderboard() RETURNS TABLE(id uuid,display_name text,country text,lifetime_credits integer,credits integer,profile_frame text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT p.id,p.display_name,p.country,p.lifetime_credits,p.credits,p.profile_frame FROM public.profiles p
 JOIN public.account_roles r ON r.user_id=p.id WHERE r.account_type='student'
 ORDER BY p.lifetime_credits DESC,p.created_at ASC,p.id LIMIT 100;
$$;
REVOKE ALL ON FUNCTION public.redeem_credit_reward(text),public.open_credit_reward(text),public.equip_credit_frame(text),public.student_credit_leaderboard() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.redeem_credit_reward(text),public.open_credit_reward(text),public.equip_credit_frame(text),public.student_credit_leaderboard() TO authenticated;

-- Bring legacy duel bonuses under the same rolling 500-credit cap.
CREATE OR REPLACE FUNCTION public.complete_challenge(_challenge_id uuid,_opponent_id uuid,_name text,_score integer,_seconds integer)
RETURNS public.challenges LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE c public.challenges;winner uuid;lock_user uuid;BEGIN
 SELECT * INTO c FROM public.challenges WHERE id=_challenge_id FOR UPDATE;
 IF NOT FOUND OR c.status<>'open' OR c.creator_id=_opponent_id THEN RAISE EXCEPTION 'Challenge cannot be completed';END IF;
 IF _score<0 OR _score>6 OR _seconds<0 OR _seconds>7200 THEN RAISE EXCEPTION 'Invalid result';END IF;
 FOR lock_user IN SELECT unnest(ARRAY[c.creator_id,_opponent_id]) ORDER BY 1 LOOP PERFORM pg_advisory_xact_lock(hashtextextended(lock_user::text,1));END LOOP;
 winner:=CASE WHEN _score>c.creator_score THEN _opponent_id WHEN _score<c.creator_score THEN c.creator_id ELSE NULL END;
 UPDATE public.challenges SET opponent_id=_opponent_id,opponent_name=left(_name,60),opponent_score=_score,opponent_seconds=_seconds,winner_id=winner,status='done',completed_at=now() WHERE id=c.id RETURNING * INTO c;
 IF winner IS NULL THEN
  PERFORM public.award_practice_credits(c.creator_id,'legacy-draw:'||c.id::text,c.reward/2);
  PERFORM public.award_practice_credits(_opponent_id,'legacy-draw:'||c.id::text,c.reward/2);
 ELSE PERFORM public.award_practice_credits(winner,'legacy-win:'||c.id::text,c.reward);END IF;
 RETURN c;
END $$;


-- 0013_existing_account_profiles
-- Accounts may have signed in with Google before the application tables existed.
-- Insert missing application records without changing any existing role or profile.
INSERT INTO public.profiles(id,display_name,avatar_url,country)
SELECT u.id,
 coalesce(nullif(u.raw_user_meta_data->>'full_name',''),nullif(u.raw_user_meta_data->>'name',''),split_part(u.email,'@',1)),
 u.raw_user_meta_data->>'avatar_url',
 coalesce(u.raw_user_meta_data->>'country','')
FROM auth.users u
ON CONFLICT(id) DO NOTHING;

INSERT INTO public.account_roles(user_id,account_type)
SELECT u.id,CASE WHEN u.raw_user_meta_data->>'account_type' IN ('teacher','student')
 THEN u.raw_user_meta_data->>'account_type' ELSE NULL END
FROM auth.users u
ON CONFLICT(user_id) DO NOTHING;


-- 0014_grind_credit_economy
-- Future awards only. Existing wallets, ranks, rewards and permissions are unchanged.
CREATE OR REPLACE FUNCTION public.award_practice_credits(_user_id uuid, _attempt_id text, _points integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_credits integer;
  awarded_today integer;
  allowed_points integer;
BEGIN
  IF _points < 0 OR _points > 300 THEN RAISE EXCEPTION 'Invalid award'; END IF;
  IF length(_attempt_id) < 8 OR length(_attempt_id) > 120 THEN RAISE EXCEPTION 'Invalid attempt id'; END IF;

  -- Serialize awards per user so simultaneous submissions cannot exceed the rolling cap.
  PERFORM pg_advisory_xact_lock(hashtextextended(_user_id::text, 1));

  SELECT coalesce(sum(points), 0) INTO awarded_today
  FROM public.practice_awards
  WHERE user_id = _user_id AND created_at >= now() - interval '24 hours';

  allowed_points := greatest(0, least(_points, 100 - awarded_today));

  INSERT INTO public.practice_awards (user_id, attempt_id, points)
  VALUES (_user_id, _attempt_id, allowed_points)
  ON CONFLICT (user_id, attempt_id) DO NOTHING;

  IF FOUND AND allowed_points > 0 THEN
    UPDATE public.profiles SET credits = credits + allowed_points, updated_at = now() WHERE id = _user_id;
  END IF;

  SELECT credits INTO current_credits FROM public.profiles WHERE id = _user_id;
  RETURN coalesce(current_credits, 0);
END;
$$;

CREATE OR REPLACE FUNCTION public.finish_competition(_user_id uuid,_room_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.competition_rooms;p public.competition_players;entry public.competition_players;before_credits integer;after_credits integer;points integer;best integer;winners integer;bonus integer;BEGIN
 SELECT * INTO r FROM public.competition_rooms WHERE id=_room_id FOR UPDATE;
 IF NOT FOUND OR r.status NOT IN ('active','finished') OR now()<r.starts_at THEN RAISE EXCEPTION 'Session has not started';END IF;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND user_id=_user_id) THEN RAISE EXCEPTION 'Join this room first';END IF;
 -- All credit locks are taken in a stable order, including when both friends finish together.
 FOR entry IN SELECT * FROM public.competition_players WHERE room_id=r.id ORDER BY user_id LOOP PERFORM pg_advisory_xact_lock(hashtextextended(entry.user_id::text,1));END LOOP;
 UPDATE public.competition_players SET finished_at=now() WHERE room_id=r.id AND finished_at IS NULL AND (user_id=_user_id OR now()>=r.ends_at);
 FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND finished_at IS NOT NULL LOOP
  points:=least(CASE WHEN r.mode='rain' THEN 20 ELSE 75 END,p.correct);
  SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
  SELECT public.award_practice_credits(p.user_id,'arena-base:'||r.id::text,points) INTO after_credits;
  UPDATE public.competition_players SET credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM public.competition_players WHERE room_id=r.id AND finished_at IS NULL) THEN
  SELECT max(correct) INTO best FROM public.competition_players WHERE room_id=r.id;
  SELECT count(*) INTO winners FROM public.competition_players WHERE room_id=r.id AND correct=best;
  FOR p IN SELECT * FROM public.competition_players WHERE room_id=r.id AND NOT bonus_settled LOOP
   bonus:=CASE WHEN r.solo OR best<=0 OR p.correct<>best THEN 0 ELSE (CASE WHEN r.mode='rain' THEN 2 ELSE 5 END)/winners END;
   SELECT credits INTO before_credits FROM public.profiles WHERE id=p.user_id;
   SELECT public.award_practice_credits(p.user_id,'arena-bonus:'||r.id::text,bonus) INTO after_credits;
   UPDATE public.competition_players SET bonus_settled=true,credits_awarded=credits_awarded+greatest(0,after_credits-before_credits) WHERE room_id=r.id AND user_id=p.user_id;
  END LOOP;
  UPDATE public.competition_rooms SET status='finished' WHERE id=r.id;
 END IF;
END $$;

-- Legacy six-question friend duels use the same verified daily budget.
CREATE OR REPLACE FUNCTION public.complete_challenge(
  _challenge_id uuid,
  _opponent_id uuid,
  _name text,
  _score integer,
  _seconds integer
)
RETURNS public.challenges
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  c public.challenges;
  w uuid;
  participant uuid;
BEGIN
  SELECT * INTO c FROM public.challenges WHERE id = _challenge_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Challenge not found'; END IF;
  IF c.status <> 'open' THEN RAISE EXCEPTION 'Challenge already finished'; END IF;
  IF c.creator_id = _opponent_id THEN RAISE EXCEPTION 'You cannot face your own challenge'; END IF;
  IF _score < 0 OR _score > 6 OR _seconds < 0 OR _seconds > 7200 THEN RAISE EXCEPTION 'Invalid result'; END IF;

  IF (SELECT count(*) FROM public.account_roles WHERE user_id IN (c.creator_id, _opponent_id) AND account_type = 'student') <> 2 THEN RAISE EXCEPTION 'Student accounts only'; END IF;
  FOR participant IN SELECT id FROM public.profiles WHERE id IN (c.creator_id, _opponent_id) ORDER BY id LOOP
    PERFORM pg_advisory_xact_lock(hashtextextended(participant::text,1));
  END LOOP;
  -- Time is shown for fun, but never decides the winner because client clocks are not authoritative.
  IF _score > c.creator_score THEN
    w := _opponent_id;
  ELSIF _score = c.creator_score THEN
    w := NULL;
  ELSE
    w := c.creator_id;
  END IF;

  UPDATE public.challenges SET
    opponent_id = _opponent_id,
    opponent_name = left(coalesce(_name, 'Friend'), 60),
    opponent_score = _score,
    opponent_seconds = _seconds,
    winner_id = w,
    status = 'done',
    completed_at = now()
  WHERE id = _challenge_id RETURNING * INTO c;

  IF greatest(c.creator_score,_score)>0 THEN
    IF w IS NOT NULL THEN
      PERFORM public.award_practice_credits(w,'duel:'||c.id::text,least(c.reward,5));
    ELSE
      PERFORM public.award_practice_credits(c.creator_id,'duel:'||c.id::text,least(c.reward,5)/2);
      PERFORM public.award_practice_credits(_opponent_id,'duel:'||c.id::text,least(c.reward,5)/2);
    END IF;
  END IF;
  RETURN c;
END;
$$;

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

