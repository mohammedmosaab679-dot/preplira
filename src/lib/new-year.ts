/**
 * The New Year update: a midnight-and-gold look for the Competitive section, a countdown to 1 January,
 * 30% off every Pro plan and a limited New Year crate. It starts right after the Winter update and
 * switches itself off at NEW_YEAR_END (Cairo time). The crate's window is enforced again on the
 * server (migration 0029, new_year_open).
 */
export const NEW_YEAR_START = Date.parse("2026-12-28T00:00:00+02:00");
export const NEW_YEAR_END = Date.parse("2027-01-02T00:00:00+02:00");
/** Midnight in Cairo, when 2027 begins. */
export const NEW_YEAR_MIDNIGHT = Date.parse("2027-01-01T00:00:00+02:00");
export const NEW_YEAR_DISCOUNT = 30;

export function newYearActive(now: number) {
  return now >= NEW_YEAR_START && now < NEW_YEAR_END;
}

/** Days left in the New Year update, counting today. */
export function newYearDaysLeft(now: number) {
  return Math.max(0, Math.ceil((NEW_YEAR_END - now) / 86_400_000));
}

/** A price after the New Year discount, ending in .99 like the list prices and never less than 30% off. */
export function newYearPrice(price: number) {
  const exact = price * (1 - NEW_YEAR_DISCOUNT / 100);
  const rounded = Math.floor(exact) + 0.99;
  return Math.round((rounded <= exact + 0.005 ? rounded : Math.floor(exact) - 0.01) * 100) / 100;
}

/** Time left until midnight on 1 January, or null once 2027 has begun. */
export function newYearCountdown(now: number) {
  const left = NEW_YEAR_MIDNIGHT - now;
  if (left <= 0) return null;
  const seconds = Math.floor(left / 1000);
  return {
    days: Math.floor(seconds / 86_400),
    hours: Math.floor((seconds % 86_400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}
