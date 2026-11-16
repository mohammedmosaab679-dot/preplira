ALTER TABLE public.profiles ADD COLUMN country text;

-- Leaderboard reads: anyone (including signed-out visitors) can view the
-- public ranking fields. Profiles only hold display_name, avatar_url,
-- credits, and country — no sensitive data.
CREATE POLICY "Anyone can view profiles for leaderboard"
  ON public.profiles FOR SELECT TO anon
  USING (true);

GRANT SELECT ON public.profiles TO anon;