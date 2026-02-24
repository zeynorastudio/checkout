const CUMULATIVE_THRESHOLDS = [0.3, 0.5, 0.7, 0.8, 0.88, 0.95, 0.99975, 1] as const;
const DISCOUNT_VALUES = [2, 2.5, 3, 3.5, 4, 4.5, 5, 10] as const;

export type WeightedDiscountResult = {
  discount: number;
  isJackpot: boolean;
};

export function getWeightedDiscount(): WeightedDiscountResult {
  const r = Math.random();
  let index = 0;
  while (index < CUMULATIVE_THRESHOLDS.length && r > CUMULATIVE_THRESHOLDS[index]) {
    index++;
  }
  const discount = DISCOUNT_VALUES[index];
  return {
    discount,
    isJackpot: discount === 10,
  };
}
