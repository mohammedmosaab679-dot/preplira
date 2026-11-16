export function earnedCreditDiscount(earned: number): boolean {
  return Number.isFinite(earned) && earned >= 5000;
}
export function validCreditCoupon(
  coupon: {
    valid?: boolean;
    percent_off: number | null;
    amount_off: number | null;
    duration: string;
    applies_to?: { products: string[] };
  },
  productId: string,
): boolean {
  return (
    coupon.valid === true &&
    coupon.percent_off === 20 &&
    coupon.amount_off === null &&
    coupon.duration === "forever" &&
    (!coupon.applies_to || coupon.applies_to.products.includes(productId))
  );
}
