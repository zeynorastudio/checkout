"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const VALID_CODES = ["SAAD", "MOHSIN"];
const COUPON_BONUS_PERCENT = 2.5;
const DISCOUNT_CAP = 10;

export type CouponSectionProps = {
  baseDiscountPercent: number;
  onCouponApplied: (addedPercent: number) => void;
  disabled: boolean;
};

export function CouponSection({
  baseDiscountPercent,
  onCouponApplied,
  disabled,
}: CouponSectionProps) {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (baseDiscountPercent >= DISCOUNT_CAP) return null;

  const handleApply = () => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setError("Enter a coupon code");
      return;
    }
    if (applied) return;

    const valid = VALID_CODES.includes(trimmed);
    if (!valid) {
      setError("Invalid coupon code");
      return;
    }

    setError(null);
    setApplied(true);
    onCouponApplied(COUPON_BONUS_PERCENT);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-10 border-t border-ink/10 pt-8"
    >
      <h2 className="font-serif text-xl font-semibold text-ink">
        Have a coupon code?
      </h2>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError(null);
          }}
          onKeyDown={(e) => e.key === "Enter" && handleApply()}
          disabled={disabled || applied}
          placeholder="Enter code"
          className="flex-1 rounded-xl border border-ink/15 bg-white/60 px-4 py-3 font-sans text-ink outline-none transition placeholder:text-ink/40 focus:border-gold focus:ring-2 focus:ring-gold/20 disabled:opacity-60"
        />
        <motion.button
          type="button"
          onClick={handleApply}
          disabled={disabled || applied}
          whileHover={!disabled && !applied ? { scale: 1.02 } : {}}
          whileTap={!disabled && !applied ? { scale: 0.98 } : {}}
          className="rounded-xl bg-gradient-to-br from-gold-light via-gold to-gold-dark px-5 py-3 font-sans text-sm font-semibold text-white shadow-gold transition hover:shadow-gold-lg disabled:cursor-not-allowed disabled:opacity-50"
        >
          {applied ? "Applied" : "Apply"}
        </motion.button>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 font-sans text-sm text-red-700"
          >
            {error}
          </motion.p>
        )}
        {applied && (
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-2 font-sans text-sm font-medium text-green-800"
          >
            +{COUPON_BONUS_PERCENT}% applied
          </motion.p>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
