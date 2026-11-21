export const PRO_DISCOUNT_MILESTONE = 10_000;
export const MAX_PRO_DISCOUNT = 50;
export const STORE_PRO_DISCOUNTS = [5, 10, 25, 50];

export function bestCreditDiscount(earned: number, storeDiscount = 0): number {
  if (earnedCreditDiscount(earned)) return MAX_PRO_DISCOUNT;
  return STORE_PRO_DISCOUNTS.includes(storeDiscount) ? storeDiscount : 0;
}

export function earnedCreditDiscount(earned: number): boolean {
  return Number.isFinite(earned) && earned >= PRO_DISCOUNT_MILESTONE;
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
  percentage = MAX_PRO_DISCOUNT,
): boolean {
  return (
    coupon.valid === true &&
    coupon.percent_off === percentage &&
    coupon.amount_off === null &&
    coupon.duration === "forever" &&
    (!coupon.applies_to || coupon.applies_to.products.includes(productId))
  );
}
