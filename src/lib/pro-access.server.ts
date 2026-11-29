import type { SupabaseClient } from "@supabase/supabase-js";
export async function requirePro(db: SupabaseClient, userId: string) {
  const result = await db
    .from("pro_subscriptions")
    .select("status,current_period_end")
    .eq("user_id", userId)
    .maybeSingle();
  if (
    result.error ||
    !result.data ||
    !["active", "trialing"].includes(result.data.status) ||
    !result.data.current_period_end ||
    new Date(result.data.current_period_end).getTime() <= Date.now()
  )
    throw new Error("An active Pro subscription is required.");
  return result.data;
}
