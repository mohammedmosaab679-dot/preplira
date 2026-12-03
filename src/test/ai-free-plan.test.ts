import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  AI_MONTHLY_LIMIT,
  FREE_AI_MONTHLY_LIMIT,
  PRO_ONLY_TOOL_MESSAGES,
  chatCost,
} from "@/lib/ai-usage-limit";
import {
  consumeFreeMonthlyAiQuota,
  consumeMonthlyAiQuota,
  freeMonthlyAiSlots,
  readMonthlyAiUsage,
} from "@/lib/monthly-ai-quota.server";
import { usageLeft, usageSummary } from "@/components/AiUsageMeter";

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-03T12:00:00Z"));
});
afterEach(() => vi.useRealTimers());

function database() {
  const rows = new Map<string, { id: string; user_id: string; feature: string }>();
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
        rows.set(row.id, row);
        return { error: null };
      },
    }),
  } as unknown as SupabaseClient;
  return { db, rows };
}

describe("free AI chatbot allowance", () => {
  it("allows the monthly free allowance and resets on the first of next month", async () => {
    const { db } = database();
    const results = [];
    for (let i = 0; i < FREE_AI_MONTHLY_LIMIT + 3; i++)
      results.push(await consumeFreeMonthlyAiQuota(db, "student", "chat"));
    expect(results.filter(Boolean)).toHaveLength(FREE_AI_MONTHLY_LIMIT);
    const { resetsAt, ids } = await freeMonthlyAiSlots("student");
    expect(resetsAt).toBe("2027-01-01T00:00:00.000Z");
    expect(await readMonthlyAiUsage(db, ids, "student")).toHaveLength(FREE_AI_MONTHLY_LIMIT);
    vi.setSystemTime(new Date("2027-01-01T00:00:01Z"));
    expect(await consumeFreeMonthlyAiQuota(db, "student", "chat")).toBe(true);
  });

  it("charges long chats two units and refuses when fewer remain than a request costs", async () => {
    const { db, rows } = database();
    for (let i = 0; i < FREE_AI_MONTHLY_LIMIT - 1; i++) await consumeFreeMonthlyAiQuota(db, "s", "chat");
    expect(await consumeFreeMonthlyAiQuota(db, "s", "chat", 2)).toBe(false);
    expect(rows.size).toBe(FREE_AI_MONTHLY_LIMIT - 1);
    expect(await consumeFreeMonthlyAiQuota(db, "s", "chat", 1)).toBe(true);
  });

  it("keeps the free and Pro allowances separate", async () => {
    const { db } = database();
    for (let i = 0; i < FREE_AI_MONTHLY_LIMIT; i++) await consumeFreeMonthlyAiQuota(db, "s", "chat");
    expect(await consumeMonthlyAiQuota(db, "s", "chat", "2026-12-20T00:00:00Z", 2)).toBe(true);
  });

  it("costs one unit for a short chat and two for a long one", () => {
    expect(chatCost([{ content: "Explain transitions." }])).toBe(1);
    expect(chatCost(Array.from({ length: 7 }, () => ({ content: "hi" })))).toBe(2);
    expect(chatCost([{ content: "x".repeat(3001) }])).toBe(2);
  });
});

describe("AI messages and usage display", () => {
  it("gives every Pro-only AI tool its own message", () => {
    const messages = Object.values(PRO_ONLY_TOOL_MESSAGES);
    expect(Object.keys(PRO_ONLY_TOOL_MESSAGES).sort()).toEqual(
      ["diagnostic-analysis", "mistake-lab", "question-assistant", "review-plan"].sort(),
    );
    expect(new Set(messages).size).toBe(messages.length);
    for (const message of messages) expect(message).toMatch(/part of Pro/);
  });

  it("describes usage as the share of this month's AI left", () => {
    const free = { plan: "free" as const, used: 0, limit: FREE_AI_MONTHLY_LIMIT, nextAvailableAt: "2027-01-01T00:00:00.000Z", byTool: {} };
    expect(usageSummary(free)).toBe("Free plan: 100% of this month's AI left. Resets Jan 1. Longer chats use more.");
    const pro = { plan: "pro" as const, used: 9, limit: AI_MONTHLY_LIMIT, nextAvailableAt: "2026-12-20T00:00:00.000Z", byTool: {} };
    expect(usageLeft(pro)).toBe(70);
    expect(usageSummary(pro)).toBe(
      "Pro plan: 70% of this billing month's AI left. Resets Dec 20. Longer chats use more. Shared across all AI tools.",
    );
  });
});
