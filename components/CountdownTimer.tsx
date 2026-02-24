"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const STORAGE_KEY = "zeynora_reward_expiry";
const DURATION_MS = 2 * 60 * 1000;

export type CountdownTimerProps = {
  startedAt: number | null;
  onExpire: () => void;
  expired: boolean;
};

function formatTime(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function CountdownTimer({
  startedAt,
  onExpire,
  expired,
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    if (expired) {
      setRemaining(0);
      return;
    }

    const getEndTime = (): number => {
      if (typeof window === "undefined") return 0;
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed)) return parsed;
      }
      if (startedAt) {
        const end = startedAt + DURATION_MS;
        localStorage.setItem(STORAGE_KEY, String(end));
        return end;
      }
      return 0;
    };

    const endTime = getEndTime();
    if (!endTime) return;

    const tick = () => {
      const now = Date.now();
      const left = endTime - now;
      if (left <= 0) {
        setRemaining(0);
        onExpire();
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      setRemaining(left);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [startedAt, onExpire, expired]);

  if (expired) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-4 font-sans text-sm font-medium text-red-700"
      >
        Session Expired
      </motion.p>
    );
  }

  if (remaining === null || startedAt === null) return null;

  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-4 font-sans text-sm text-ink/80"
    >
      Valid for {formatTime(remaining)}
    </motion.p>
  );
}

export function getStoredExpiry(): number | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  const parsed = parseInt(stored, 10);
  return isNaN(parsed) ? null : parsed;
}

export function isSessionExpired(): boolean {
  const end = getStoredExpiry();
  if (!end) return false;
  return Date.now() >= end;
}
