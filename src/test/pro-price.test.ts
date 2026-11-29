import { describe, expect, it } from "vitest";
import { isProMonthlyPrice } from "../../supabase/functions/_shared/pro-price.ts";

const monthlyPro = {
  active: true,
  currency: "usd",
  unit_amount: 999,
  recurring: { interval: "month", interval_count: 1 },
};

describe("Pro checkout price", () => {
  it("accepts the active $9.99 USD monthly price", () => {
    expect(isProMonthlyPrice(monthlyPro)).toBe(true);
  });

  it.each([
    ["the previous amount", { ...monthlyPro, unit_amount: 799 }],
    ["an incorrect amount", { ...monthlyPro, unit_amount: 79 }],
    ["a variable amount", { ...monthlyPro, unit_amount: null }],
    ["another currency", { ...monthlyPro, currency: "eur" }],
    ["an archived price", { ...monthlyPro, active: false }],
    ["a one-time payment", { ...monthlyPro, recurring: null }],
    ["annual billing", { ...monthlyPro, recurring: { interval: "year", interval_count: 1 } }],
    [
      "billing every three months",
      { ...monthlyPro, recurring: { interval: "month", interval_count: 3 } },
    ],
  ])("rejects %s before checkout", (_reason, price) => {
    expect(isProMonthlyPrice(price)).toBe(false);
  });
});
