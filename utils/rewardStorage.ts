const REWARD_KEY = "zeynora_reward_state";
const EXPIRY_KEY = "zeynora_reward_expiry";
const DURATION_MS = 2 * 60 * 1000;

export type StoredReward = {
  billAmount: number;
  baseDiscountPercent: number;
  isJackpot: boolean;
  startedAt: number;
};

export function saveRewardState(data: StoredReward): void {
  if (typeof window === "undefined") return;
  const end = data.startedAt + DURATION_MS;
  localStorage.setItem(REWARD_KEY, JSON.stringify(data));
  localStorage.setItem(EXPIRY_KEY, String(end));
}

export function getStoredReward(): StoredReward | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(REWARD_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredReward;
    if (
      typeof parsed.billAmount === "number" &&
      typeof parsed.baseDiscountPercent === "number" &&
      typeof parsed.isJackpot === "boolean" &&
      typeof parsed.startedAt === "number"
    ) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

export function clearRewardState(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(REWARD_KEY);
  localStorage.removeItem(EXPIRY_KEY);
}

export function isRewardSessionExpired(): boolean {
  if (typeof window === "undefined") return true;
  const end = localStorage.getItem(EXPIRY_KEY);
  if (!end) return true;
  return Date.now() >= parseInt(end, 10);
}
