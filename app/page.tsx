"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BillEntry } from "@/components/BillEntry";
import { RewardReveal } from "@/components/RewardReveal";
import { getWeightedDiscount } from "@/utils/weightedDiscount";
import {
  getStoredReward,
  clearRewardState,
  saveRewardState,
  isRewardSessionExpired,
} from "@/utils/rewardStorage";

const MIN_BILL = 500;
const MAX_BILL = 50000;

type Screen = "entry" | "reward";

type RewardState = {
  billAmount: number;
  baseDiscountPercent: number;
  isJackpot: boolean;
  startedAt: number;
} | null;

export default function ZeynoraRewardPage() {
  const [screen, setScreen] = useState<Screen>("entry");
  const [billInput, setBillInput] = useState("");
  const [reward, setReward] = useState<RewardState>(null);
  const [animating, setAnimating] = useState(false);
  const [isRestored, setIsRestored] = useState(false);

  const restoreSession = useCallback(() => {
    if (typeof window === "undefined") return;
    if (isRewardSessionExpired()) {
      clearRewardState();
      return;
    }
    const stored = getStoredReward();
    if (stored) {
      setReward(stored);
      setIsRestored(true);
      setScreen("reward");
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const handleReveal = useCallback(() => {
    const raw = billInput.replace(/\D/g, "");
    const num = raw === "" ? 0 : parseInt(raw, 10);
    if (num < MIN_BILL || num > MAX_BILL) return;
    if (animating || reward) return;

    setAnimating(true);
    const { discount, isJackpot } = getWeightedDiscount();
    const startedAt = Date.now();
    const next: RewardState = {
      billAmount: num,
      baseDiscountPercent: discount,
      isJackpot,
      startedAt,
    };
    setReward(next);
    saveRewardState(next);
    setIsRestored(false);
    setScreen("reward");
    setAnimating(false);
  }, [billInput, animating, reward]);

  const handleExpire = useCallback(() => {
    clearRewardState();
  }, []);

  const getValidationError = (): string | null => {
    if (billInput === "") return null;
    const num = parseInt(billInput.replace(/\D/g, ""), 10);
    if (isNaN(num)) return "Enter a valid amount";
    if (num < 0) return "Amount cannot be negative";
    if (num < MIN_BILL) return `Minimum amount is ₹${MIN_BILL}`;
    if (num > MAX_BILL) return `Maximum amount is ₹${MAX_BILL}`;
    return null;
  };

  return (
    <main className="min-h-screen bg-cream pt-12 pb-16 sm:pt-16">
      <div className="mx-auto max-w-lg">
        <AnimatePresence mode="wait">
          {screen === "entry" && (
            <motion.div
              key="entry"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3 }}
            >
              <BillEntry
                value={billInput}
                error={getValidationError()}
                disabled={animating}
                onChange={setBillInput}
                onSubmit={handleReveal}
              />
            </motion.div>
          )}
          {screen === "reward" && reward && (
            <motion.div
              key="reward"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <RewardReveal
                billAmount={reward.billAmount}
                baseDiscountPercent={reward.baseDiscountPercent}
                isJackpot={reward.isJackpot}
                startedAt={reward.startedAt}
                onExpire={handleExpire}
                isRestored={isRestored}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
