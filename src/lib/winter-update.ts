/**
 * The Winter update: a seasonal look for the Competitive section, 20% off every Pro plan and a
 * limited Winter crate. Everything here switches itself off at WINTER_END (Cairo time).
 * The crate's window is enforced again on the server (migration 0023).
 */
export const WINTER_START = Date.parse("2026-12-06T00:00:00+02:00");
export const WINTER_END = Date.parse("2026-12-27T00:00:00+02:00");
export const WINTER_DISCOUNT = 20;

export function winterActive(now: number) {
  return now >= WINTER_START && now < WINTER_END;
}

/** Days left in the Winter update, counting today. */
export function winterDaysLeft(now: number) {
  return Math.max(0, Math.ceil((WINTER_END - now) / 86_400_000));
}

/** Pro plans in USD. Savings are against paying monthly for the same time. */
export const PRO_PLANS = [
  { id: "monthly", label: "Monthly", months: 1, price: 9.99 },
  { id: "quarter", label: "3 months", months: 3, price: 24.99 },
  { id: "half", label: "6 months", months: 6, price: 44.99 },
  { id: "annual", label: "12 months", months: 12, price: 79.99 },
] as const;
export type ProPlanId = (typeof PRO_PLANS)[number]["id"];

/** A price after the winter discount, rounded down to end in .99 like the list prices. */
export function winterPrice(price: number) {
  return Math.floor(price * (1 - WINTER_DISCOUNT / 100)) + 0.99;
}

export function planSavings(plan: (typeof PRO_PLANS)[number], price: number = plan.price) {
  return Math.round(100 * (1 - price / (PRO_PLANS[0].price * plan.months)));
}

/** Only the Competitive section wears the winter theme; Prep keeps its everyday look. */
export function winterThemed(competitive: boolean) {
  return competitive;
}
