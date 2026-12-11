/**
 * Pro discount for the longest streak reached. It applies to the first month of the monthly plan
 * only, once per student, and never adds to another discount. Checkout is not open yet: when it
 * is, the server must read best_streak itself and use a one-time coupon.
 */
export const STREAK_DISCOUNTS = [
  { days: 100, percent: 50 },
  { days: 75, percent: 25 },
  { days: 50, percent: 10 },
];

export function streakDiscount(bestStreak: number): number {
  return STREAK_DISCOUNTS.find((tier) => bestStreak >= tier.days)?.percent ?? 0;
}
