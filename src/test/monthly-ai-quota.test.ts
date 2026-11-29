import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { AI_MONTHLY_LIMIT } from "@/lib/ai-usage-limit";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  consumeMonthlyAiQuota,
  monthlyAiSlots,
  readMonthlyAiUsage,
} from "@/lib/monthly-ai-quota.server";
import { bestCreditDiscount } from "../../supabase/functions/_shared/credit-discount";
import { PRO_MONTHLY_CENTS } from "../../supabase/functions/_shared/pro-price";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-01-31T12:00:00Z"));
});
afterEach(() => vi.useRealTimers());

function database() {
  const rows = new Map<
    string,
    { id: string; user_id: string; feature: string; created_at: string }
  >();
  const db = {
    from: () => ({
      select: () => ({
        eq: (_key: string, userId: string) => ({
          in: (_field: string, ids: string[]) =>
            Promise.resolve({
              data: [...rows.values()].filter((r) => r.user_id === userId && ids.includes(r.id)),
              error: null,
            }),
        }),
      }),
      insert: async (row: { id: string; user_id: string; feature: string }) => {
        if (rows.has(row.id)) return { error: { code: "23505" } };
        rows.set(row.id, { ...row, created_at: new Date().toISOString() });
        return { error: null };
      },
    }),
  } as unknown as SupabaseClient;
  return { db, rows };
}

it("caps concurrent requests across all tools at the monthly limit and isolates each user", async () => {
  const { db, rows } = database();
  const expiry = "2026-02-28T12:00:00Z";
  const results = await Promise.all(
    Array.from({ length: AI_MONTHLY_LIMIT + 25 }, (_, i) =>
      consumeMonthlyAiQuota(db, "student", i % 2 ? "question-assistant" : "chat", expiry),
    ),
  );
  expect(results.filter(Boolean)).toHaveLength(AI_MONTHLY_LIMIT);
  expect(rows.size).toBe(AI_MONTHLY_LIMIT);
  const slots = await monthlyAiSlots("student", expiry);
  expect(await readMonthlyAiUsage(db, slots.ids, "student")).toHaveLength(AI_MONTHLY_LIMIT);
  expect(await consumeMonthlyAiQuota(db, "friend", "mistake-lab", expiry)).toBe(true);
});

it("keeps a billing allowance stable across calendar months and resets at renewal", async () => {
  const { db } = database();
  const expiry = "2026-02-28T12:00:00Z";
  const first = await monthlyAiSlots("student", expiry);
  await consumeMonthlyAiQuota(db, "student", "chat", expiry);
  vi.setSystemTime(new Date("2026-02-01T12:00:00Z"));
  expect(await monthlyAiSlots("student", expiry)).toEqual(first);
  vi.setSystemTime(new Date(expiry));
  await expect(monthlyAiSlots("student", expiry)).rejects.toThrow("expired");
  const renewed = await monthlyAiSlots("student", "2026-03-31T12:00:00Z");
  expect(renewed.ids).not.toEqual(first.ids);
  expect(await readMonthlyAiUsage(db, renewed.ids, "student")).toHaveLength(0);
});

it("resets long complimentary grants by UTC calendar month", async () => {
  const first = await monthlyAiSlots("creator", "2099-01-01T00:00:00Z");
  expect(first.resetsAt).toBe("2026-02-01T00:00:00.000Z");
  vi.setSystemTime(new Date("2026-02-01T00:00:00Z"));
  expect((await monthlyAiSlots("creator", "2099-01-01T00:00:00Z")).ids).not.toEqual(first.ids);
});

it("uses the best crate or lifetime discount and rounds the maximum to $5", () => {
  expect(bestCreditDiscount(0, 25)).toBe(25);
  expect(bestCreditDiscount(9999, 50)).toBe(50);
  expect(bestCreditDiscount(10000, 25)).toBe(50);
  expect(bestCreditDiscount(10000, 50)).toBe(50);
  expect(Math.round((PRO_MONTHLY_CENTS * (100 - bestCreditDiscount(10000, 50))) / 100)).toBe(500);
});
