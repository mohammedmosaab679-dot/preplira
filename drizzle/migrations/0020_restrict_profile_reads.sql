BEGIN;

DROP POLICY IF EXISTS "Anyone can view profiles for leaderboard" ON public.profiles;
DROP POLICY IF EXISTS "Authenticated can view profiles for leaderboard" ON public.profiles;
REVOKE SELECT ON public.profiles FROM PUBLIC, anon;

-- The existing own-profile policy still serves the account and rewards screens.
-- Teacher rosters may look up students enrolled in a classroom they own.
DROP POLICY IF EXISTS "Teachers can read enrolled student profiles" ON public.profiles;
CREATE POLICY "Teachers can read enrolled student profiles"
  ON public.profiles FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.classroom_members AS membership
      WHERE membership.student_id = profiles.id
        AND public.owns_class(membership.class_id)
    )
  );

NOTIFY pgrst, 'reload schema';
COMMIT;
