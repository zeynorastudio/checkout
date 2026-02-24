"use client";

import { motion } from "framer-motion";

const MIN_BILL = 500;
const MAX_BILL = 50000;
const INSTAGRAM_URL = "https://www.instagram.com/zeynorastudio/?hl=en";

export type BillEntryProps = {
  value: string;
  error: string | null;
  disabled: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

export function BillEntry({
  value,
  error,
  disabled,
  onChange,
  onSubmit,
}: BillEntryProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    if (raw === "") {
      onChange("");
      return;
    }
    const num = parseInt(raw, 10);
    if (num <= MAX_BILL) onChange(raw);
    else onChange(String(MAX_BILL));
  };

  const numValue = value === "" ? 0 : parseInt(value, 10);
  const isValid =
    value !== "" &&
    numValue >= MIN_BILL &&
    numValue <= MAX_BILL &&
    !error;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto w-full max-w-sm px-4 text-center"
    >
      <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Unlock up to 10% Off Today
      </h1>
      <p className="mt-3 font-sans text-sm font-medium text-ink/80 sm:text-base">
        Enter your bill amount to reveal your reward.
      </p>

      <div className="mt-8">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-sans text-lg text-ink/70">
            ₹
          </span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={value}
            onChange={handleChange}
            disabled={disabled}
            aria-invalid={!!error}
            className="w-full rounded-xl border border-ink/15 bg-white/60 py-4 pl-10 pr-4 font-sans text-lg text-ink outline-none transition placeholder:text-ink/40 focus:border-gold focus:ring-2 focus:ring-gold/20 disabled:opacity-60"
          />
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 text-left font-sans text-sm text-red-700"
          >
            {error}
          </motion.p>
        )}
        {!error && value !== "" && (numValue < MIN_BILL || numValue > MAX_BILL) && (
          <p className="mt-2 text-left font-sans text-sm text-amber-800">
            Enter an amount between ₹500 and ₹50,000
          </p>
        )}
      </div>

      <motion.button
        type="button"
        onClick={onSubmit}
        disabled={!isValid || disabled}
        whileHover={isValid && !disabled ? { scale: 1.02 } : {}}
        whileTap={isValid && !disabled ? { scale: 0.98 } : {}}
        className="mt-6 w-full rounded-xl bg-gradient-to-br from-gold-light via-gold to-gold-dark px-6 py-4 font-sans text-sm font-semibold text-white shadow-gold transition hover:shadow-gold-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-gold"
      >
        Reveal My Reward
      </motion.button>

      <div className="mt-12 border-t border-ink/10 pt-8">
        <p className="font-sans text-sm text-ink/70">Stay on track with us</p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block font-sans text-sm font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 transition hover:decoration-gold"
        >
          @zeynorastudio
        </a>
      </div>
    </motion.div>
  );
}
