"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { CouponSection } from "./CouponSection";
import { CountdownTimer, isSessionExpired } from "./CountdownTimer";
import { calculateFinal, applyCouponDiscount } from "@/utils/calculateFinal";

const DISCOUNT_CAP = 10;

export type RewardRevealProps = {
  billAmount: number;
  baseDiscountPercent: number;
  isJackpot: boolean;
  startedAt: number | null;
  onExpire: () => void;
  isRestored?: boolean;
};

export function RewardReveal({
  billAmount,
  baseDiscountPercent,
  isJackpot,
  startedAt,
  onExpire,
  isRestored = false,
}: RewardRevealProps) {
  const [displayPercent, setDisplayPercent] = useState(isRestored ? baseDiscountPercent : 0);
  const [couponPercent, setCouponPercent] = useState(0);
  const [expired, setExpired] = useState(false);

  const totalDiscount = applyCouponDiscount(baseDiscountPercent, couponPercent, DISCOUNT_CAP);
  const { youSave, finalPayable } = calculateFinal(billAmount, totalDiscount);

  useEffect(() => {
    if (isRestored) return;
    const duration = 1500;
    const steps = 40;
    const step = baseDiscountPercent / steps;
    const interval = duration / steps;
    let current = 0;
    const id = setInterval(() => {
      current += step;
      if (current >= baseDiscountPercent) {
        setDisplayPercent(baseDiscountPercent);
        clearInterval(id);
        return;
      }
      setDisplayPercent(current);
    }, interval);
    return () => clearInterval(id);
  }, [baseDiscountPercent, isRestored]);

  useEffect(() => {
    if (isRestored) return;
    const burst = isJackpot ? 250 : 120;
    const count = isJackpot ? 3 : 1;
    const fire = (i: number) => {
      confetti({
        particleCount: burst,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#D4AF37", "#B8860B", "#8B6914", "#F5EFE6"],
      });
      if (i < count - 1) setTimeout(() => fire(i + 1), 300);
    };
    const t = setTimeout(() => fire(0), 400);
    return () => clearTimeout(t);
  }, [isJackpot, isRestored]);

  useEffect(() => {
    const check = () => {
      if (isSessionExpired()) {
        setExpired(true);
        onExpire();
      }
    };
    check();
    const id = setInterval(check, 1000);
    return () => clearInterval(id);
  }, [onExpire]);

  const showCoupon = baseDiscountPercent < DISCOUNT_CAP;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto w-full max-w-sm px-4"
    >
      <h2 className="text-center font-serif text-2xl font-semibold text-ink sm:text-3xl">
        You unlocked{" "}
        <motion.span
          key={displayPercent}
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          className="text-gold-dark"
        >
          {displayPercent.toFixed(1)}% OFF
        </motion.span>
      </h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 rounded-2xl border border-ink/10 bg-white/40 p-6"
      >
        <div className="space-y-3 font-sans text-sm">
          <div className="flex justify-between">
            <span className="text-ink/80">Bill Amount</span>
            <span className="font-medium text-ink">₹{billAmount.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink/80">You Save</span>
            <span className="font-medium text-green-800">₹{youSave.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between border-t border-ink/10 pt-3">
            <span className="font-medium text-ink">Final Payable</span>
            <span className="font-semibold text-ink">₹{finalPayable.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <CountdownTimer
          startedAt={startedAt}
          onExpire={onExpire}
          expired={expired}
        />
      </motion.div>

      {showCoupon && (
        <CouponSection
          baseDiscountPercent={baseDiscountPercent}
          onCouponApplied={setCouponPercent}
          disabled={expired}
        />
      )}
    </motion.div>
  );
}
