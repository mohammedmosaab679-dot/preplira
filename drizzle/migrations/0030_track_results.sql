-- ACT, AP and EST practice results, so the AI study plan and mistake drills follow the student to
-- any device. Students can add, read and delete only their own rows; results are never edited.
CREATE TABLE IF NOT EXISTS public.track_results (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  exam text NOT NULL CHECK (exam IN ('act', 'ap', 'est')),
  subject text NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 60),
  area text NOT NULL CHECK (char_length(area) BETWEEN 1 AND 120),
  area_label text NOT NULL CHECK (char_length(area_label) BETWEEN 1 AND 160),
  correct integer NOT NULL CHECK (correct >= 0),
  total integer NOT NULL CHECK (total BETWEEN 1 AND 300),
  seconds integer NOT NULL CHECK (seconds BETWEEN 0 AND 86400),
  items jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (octet_length(items::text) <= 200000),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (correct <= total)
);

CREATE INDEX IF NOT EXISTS track_results_user_exam_created_idx
  ON public.track_results (user_id, exam, created_at DESC);

ALTER TABLE public.track_results ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.track_results FROM anon, authenticated;
GRANT SELECT, INSERT, DELETE ON public.track_results TO authenticated;
GRANT ALL ON public.track_results TO service_role;

DROP POLICY IF EXISTS "Students read their own track results" ON public.track_results;
CREATE POLICY "Students read their own track results" ON public.track_results
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "Students add their own track results" ON public.track_results;
CREATE POLICY "Students add their own track results" ON public.track_results
  FOR INSERT TO authenticated WITH CHECK (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "Students delete their own track results" ON public.track_results;
CREATE POLICY "Students delete their own track results" ON public.track_results
  FOR DELETE TO authenticated USING (user_id = (SELECT auth.uid()));
