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
