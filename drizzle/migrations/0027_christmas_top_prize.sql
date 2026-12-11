-- 0024 added tier 5 (the Christmas-only prize) but the table still allowed only 0 to 4,
-- so drawing that prize failed.
ALTER TABLE public.credit_store_draws
  DROP CONSTRAINT IF EXISTS credit_store_draws_tier_check,
  ADD CONSTRAINT credit_store_draws_tier_check CHECK (tier BETWEEN 0 AND 5);
