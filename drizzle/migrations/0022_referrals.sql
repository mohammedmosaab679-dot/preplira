-- Invite a friend: when a student who joined through a friend's link finishes their first
-- practice test, the friend gets 200 credits and the new student gets 100. Each student can be
-- invited once, and each inviter is rewarded for at most 10 friends in any 30 days. Server-only.
BEGIN;

CREATE TABLE public.referrals (
  invitee_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  referrer_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (invitee_id <> referrer_id)
);
CREATE INDEX referrals_referrer_created_idx ON public.referrals (referrer_id, created_at DESC);
GRANT ALL ON public.referrals TO service_role;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.claim_referral(_invitee uuid, _referrer uuid)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  recent integer;
BEGIN
  IF _invitee = _referrer THEN RETURN 'self'; END IF;
  IF (SELECT count(*) FROM public.account_roles
        WHERE user_id IN (_invitee, _referrer) AND account_type = 'student') <> 2 THEN
    RETURN 'not-students';
  END IF;
  -- Only new accounts can be invited, and only once they have finished a practice test.
  IF NOT EXISTS (SELECT 1 FROM public.profiles
                   WHERE id = _invitee AND created_at >= pg_catalog.now() - interval '14 days') THEN
    RETURN 'not-new';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.practice_awards
                   WHERE user_id = _invitee AND attempt_id LIKE 'exam:%') THEN
    RETURN 'no-test-yet';
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(_referrer::text, 7));
  SELECT count(*) INTO recent FROM public.referrals
    WHERE referrer_id = _referrer AND created_at >= pg_catalog.now() - interval '30 days';
  IF recent >= 10 THEN RETURN 'referrer-limit'; END IF;

  INSERT INTO public.referrals (invitee_id, referrer_id) VALUES (_invitee, _referrer)
    ON CONFLICT (invitee_id) DO NOTHING;
  IF NOT FOUND THEN RETURN 'already'; END IF;

  INSERT INTO public.practice_awards (user_id, attempt_id, points)
    VALUES (_invitee, 'referral-joined', 100), (_referrer, 'referral:' || _invitee::text, 200)
    ON CONFLICT (user_id, attempt_id) DO NOTHING;
  UPDATE public.profiles SET credits = credits + 100, updated_at = pg_catalog.now() WHERE id = _invitee;
  UPDATE public.profiles SET credits = credits + 200, updated_at = pg_catalog.now() WHERE id = _referrer;
  RETURN 'rewarded';
END;
$$;
REVOKE EXECUTE ON FUNCTION public.claim_referral(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_referral(uuid, uuid) TO service_role;

COMMIT;
