export function calculateFinal(
  billAmount: number,
  discountPercent: number
): { youSave: number; finalPayable: number } {
  const youSave = Math.round((billAmount * discountPercent) / 100);
  const finalPayable = billAmount - youSave;
  return { youSave, finalPayable };
}

export function applyCouponDiscount(
  baseDiscountPercent: number,
  couponPercent: number,
  capPercent: number = 10
): number {
  const total = baseDiscountPercent + couponPercent;
  return Math.min(total, capPercent);
}
