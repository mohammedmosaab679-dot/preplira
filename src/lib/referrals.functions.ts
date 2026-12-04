import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { ReferralResult } from "./referrals";

const RESULTS = new Set<ReferralResult>([
  "rewarded",
  "already",
  "self",
  "not-students",
  "not-new",
  "no-test-yet",
  "referrer-limit",
]);

/**
 * Called after a student's exam credits are saved. The database function checks that both are
 * student accounts, the invitee is new and has finished a practice test, and the inviter is under
 * 10 rewarded friends in 30 days, then pays both once.
 */
export const claimReferral = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((value: unknown) => z.object({ referrer: z.string().uuid() }).parse(value))
  .handler(async ({ data, context }): Promise<ReferralResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const admin = supabaseAdmin as unknown as SupabaseClient;
    const result = await admin.rpc("claim_referral", {
      _invitee: context.userId,
      _referrer: data.referrer,
    });
    // Before the referrals migration is applied, invites wait on the device and try again later.
    if (result.error || !RESULTS.has(result.data as ReferralResult)) return "unavailable";
    return result.data as ReferralResult;
  });
