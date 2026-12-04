import type { SupabaseClient } from "@supabase/supabase-js";
import {
  AI_MONTHLY_LIMIT,
  FREE_AI_DAILY_SITE_LIMIT,
  FREE_AI_MONTHLY_LIMIT,
} from "./ai-usage-limit";

/** Deterministic slot ids: a fixed set of primary keys per user and allowance period. */
async function slotIds(namespace: string, userId: string, resetsAt: string, count: number) {
  return Promise.all(
    Array.from({ length: count }, async (_, slot) => {
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(`${namespace}|${userId}|${resetsAt}|${slot}`),
      );
      const hex = Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, "0"),
      ).join("");
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
    }),
  );
}

export async function monthlyAiSlots(userId: string, expiresAt: string, now = Date.now()) {
  const expiry = Date.parse(expiresAt);
  if (!Number.isFinite(expiry) || expiry <= now) throw new Error("Pro access has expired.");
  // Monthly subscriptions reset when their paid period ends. Long complimentary
  // grants reset on UTC calendar months, while shorter trials end with the grant.
  const date = new Date(now);
  const calendarEnd = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
  const end = expiry - now <= 32 * 86400000 ? expiry : calendarEnd;
  const resetsAt = new Date(end).toISOString();
  const ids = await slotIds("preplira-pro-ai-v1", userId, resetsAt, AI_MONTHLY_LIMIT);
  return { ids, resetsAt };
}

/** The free plan's chatbot allowance resets at the start of each UTC calendar month. */
export async function freeMonthlyAiSlots(userId: string, now = Date.now()) {
  const date = new Date(now);
  const resetsAt = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1),
  ).toISOString();
  const ids = await slotIds("preplira-free-ai-v1", userId, resetsAt, FREE_AI_MONTHLY_LIMIT);
  return { ids, resetsAt };
}

export async function readMonthlyAiUsage(db: SupabaseClient, ids: string[], userId: string) {
  const result = await db
    .from("ai_requests")
    .select("id,feature,created_at")
    .eq("user_id", userId)
    .in("id", ids);
  if (result.error)
    throw new Error(`AI usage could not load: ${result.error.code} ${result.error.message}`);
  return result.data as { id: string; feature: string; created_at: string }[];
}

/**
 * Claims `cost` unused slots. A fixed set of primary keys makes the allowance atomic across
 * concurrent requests and server instances, using the existing service-only table.
 */
async function consumeSlots(
  db: SupabaseClient,
  userId: string,
  feature: string,
  ids: string[],
  cost: number,
) {
  const used = new Set((await readMonthlyAiUsage(db, ids, userId)).map((row) => row.id));
  const free = ids.filter((slot) => !used.has(slot));
  if (free.length < cost) return false;
  let claimed = 0;
  for (const id of free) {
    const result = await db.from("ai_requests").insert({ id, user_id: userId, feature });
    if (!result.error) {
      claimed += 1;
      if (claimed === cost) return true;
    } else if (result.error.code !== "23505")
      throw new Error(`The AI usage check failed: ${result.error.code} ${result.error.message}`);
  }
  return false;
}

export async function consumeMonthlyAiQuota(
  db: SupabaseClient,
  userId: string,
  feature: string,
  expiresAt: string,
  cost = 1,
) {
  const { ids } = await monthlyAiSlots(userId, expiresAt);
  return consumeSlots(db, userId, feature, ids, cost);
}

export async function consumeFreeMonthlyAiQuota(
  db: SupabaseClient,
  userId: string,
  feature: string,
  cost = 1,
) {
  const { ids } = await freeMonthlyAiSlots(userId);
  return consumeSlots(db, userId, feature, ids, cost);
}

/** The Worker variable FREE_AI_DAILY_SITE_LIMIT overrides the default, capped at 2000. */
export function freeSiteDailyLimit(value = process.env["FREE_AI_DAILY_SITE_LIMIT"]) {
  const parsed = Number(value?.trim());
  return value?.trim() && Number.isInteger(parsed) && parsed >= 0
    ? Math.min(parsed, 2000)
    : FREE_AI_DAILY_SITE_LIMIT;
}

/** Marks the site-wide free-chat rows, so they never count toward anyone's own allowance. */
export const FREE_SITE_FEATURE = "free-site-day";

/** The site-wide free chatbot allowance for the current UTC day, and when it resets. */
export async function freeSiteDailySlots(limit: number, now = Date.now()) {
  const date = new Date(now);
  const day = date.toISOString().slice(0, 10);
  const resetsAt = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1),
  ).toISOString();
  const ids = await slotIds("preplira-free-site-day-v1", "site", day, limit);
  return { ids, resetsAt, dayStart: `${day}T00:00:00.000Z` };
}

/**
 * Claims `cost` of the day's site-wide free slots. The fixed set of ids keeps the total atomic;
 * counting today's rows first lets most requests claim on the first insert. Returns the claimed
 * ids so they can be released if the student's own allowance then refuses the request.
 */
export async function claimFreeSiteDaily(
  db: SupabaseClient,
  userId: string,
  limit: number,
  cost = 1,
): Promise<string[] | null> {
  if (limit <= 0) return null;
  const { ids, dayStart } = await freeSiteDailySlots(limit);
  const counted = await db
    .from("ai_requests")
    .select("id", { count: "exact", head: true })
    .eq("feature", FREE_SITE_FEATURE)
    .gte("created_at", dayStart);
  if (counted.error)
    throw new Error(`AI usage could not load: ${counted.error.code} ${counted.error.message}`);
  const start = Math.min(counted.count ?? 0, ids.length);
  if (ids.length - start < cost) return null;
  const claimed: string[] = [];
  for (const id of ids.slice(start)) {
    const result = await db
      .from("ai_requests")
      .insert({ id, user_id: userId, feature: FREE_SITE_FEATURE });
    if (!result.error) {
      claimed.push(id);
      if (claimed.length === cost) return claimed;
    } else if (result.error.code !== "23505") {
      await releaseFreeSiteDaily(db, claimed);
      throw new Error(`The AI usage check failed: ${result.error.code} ${result.error.message}`);
    }
  }
  await releaseFreeSiteDaily(db, claimed);
  return null;
}

export async function releaseFreeSiteDaily(db: SupabaseClient, ids: string[]) {
  if (ids.length) await db.from("ai_requests").delete().in("id", ids);
}
