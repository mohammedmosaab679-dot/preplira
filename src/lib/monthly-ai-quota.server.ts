import type { SupabaseClient } from "@supabase/supabase-js";
import { AI_MONTHLY_LIMIT } from "./ai-usage-limit";

export async function monthlyAiSlots(userId: string, expiresAt: string, now = Date.now()) {
  const expiry = Date.parse(expiresAt);
  if (!Number.isFinite(expiry) || expiry <= now) throw new Error("Pro access has expired.");
  // Monthly subscriptions reset when their paid period ends. Long complimentary
  // grants reset on UTC calendar months, while shorter trials end with the grant.
  const date = new Date(now);
  const calendarEnd = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
  const end = expiry - now <= 32 * 86400000 ? expiry : calendarEnd;
  const resetsAt = new Date(end).toISOString();
  const ids = await Promise.all(
    Array.from({ length: AI_MONTHLY_LIMIT }, async (_, slot) => {
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(`preplira-pro-ai-v1|${userId}|${resetsAt}|${slot}`),
      );
      const hex = Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, "0"),
      ).join("");
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
    }),
  );
  return { ids, resetsAt };
}

export async function readMonthlyAiUsage(db: SupabaseClient, ids: string[], userId: string) {
  const result = await db
    .from("ai_requests")
    .select("id,feature,created_at")
    .eq("user_id", userId)
    .in("id", ids);
  if (result.error) throw new Error("AI usage could not load.");
  return result.data as { id: string; feature: string; created_at: string }[];
}

export async function consumeMonthlyAiQuota(
  db: SupabaseClient,
  userId: string,
  feature: string,
  expiresAt: string,
) {
  const { ids } = await monthlyAiSlots(userId, expiresAt);
  const used = new Set((await readMonthlyAiUsage(db, ids, userId)).map((row) => row.id));
  for (const id of ids.filter((slot) => !used.has(slot))) {
    // A fixed set of primary keys makes the allowance atomic across concurrent
    // requests and server instances, using the existing service-only table.
    const result = await db.from("ai_requests").insert({ id, user_id: userId, feature });
    if (!result.error) return true;
    if (result.error.code !== "23505") throw new Error("The AI usage check failed.");
  }
  return false;
}
