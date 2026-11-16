type SubscriptionPrice = {
  active: boolean;
  currency: string;
  unit_amount: number | null;
  recurring: { interval: string; interval_count: number } | null;
};

/** Stripe amounts are integer cents; Pro renews every single month. */
export function isProMonthlyPrice(price: SubscriptionPrice): boolean {
  return (
    price.active &&
    price.currency === "usd" &&
    price.unit_amount === 799 &&
    price.recurring?.interval === "month" &&
    price.recurring.interval_count === 1
  );
}
