import type { SupabaseClient } from "@supabase/supabase-js";
import { AI_MONTHLY_LIMIT, PRO_ONLY_TOOL_MESSAGES } from "./ai-usage-limit";

const resetDay = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/**
 * Charges `cost` units of AI allowance. Pro members draw on their shared monthly Pro allowance for
 * every tool. Without Pro, the chatbot draws on the free monthly allowance, and every other AI
 * tool returns its own message saying what it does and that it is part of Pro.
 */
export async function consumeAiQuota(
  userId: string,
  feature: string,
  cost = 1,
): Promise<string | null> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { requirePro } = await import("./pro-access.server");
  const db = supabaseAdmin as unknown as SupabaseClient;
  let subscription: Awaited<ReturnType<typeof requirePro>> | null = null;
  try {
    subscription = await requirePro(db, userId);
  } catch {
    subscription = null;
  }
  try {
    const quota = await import("./monthly-ai-quota.server");
    if (subscription) {
      const allowed = await quota.consumeMonthlyAiQuota(
        db,
        userId,
        feature,
        subscription.current_period_end,
        cost,
      );
      return allowed
        ? null
        : `You've used this billing month's Pro AI allowance. It resets on ${resetDay(subscription.current_period_end)}.`;
    }
    if (feature !== "chat")
      return PRO_ONLY_TOOL_MESSAGES[feature] ?? "This AI tool is part of Pro. Upgrade to use it.";
    const siteLimit = quota.freeSiteDailyLimit();
    const site = await quota.claimFreeSiteDaily(db, userId, siteLimit, cost);
    if (!site)
      return "The free AI chatbot has reached today's limit for the whole site. It opens again tomorrow (UTC). Pro members can keep using every AI tool.";
    const allowed = await quota.consumeFreeMonthlyAiQuota(db, userId, feature, cost);
    if (allowed) return null;
    await quota.releaseFreeSiteDaily(db, site);
    const { resetsAt } = await quota.freeMonthlyAiSlots(userId);
    return `You've used this month's free AI chatbot allowance. It resets on ${resetDay(resetsAt)}. Pro includes ${AI_MONTHLY_LIMIT} AI requests a month across every AI tool.`;
  } catch (problem) {
    console.error("AI usage check failed:", problem instanceof Error ? problem.message : problem);
    return "The AI usage check failed. Try again in a moment.";
  }
}
