import { useState, useEffect } from 'react';

const TIMER_STORAGE_KEY = 'unity_offer_50m_timer_v2';
const TIMER_DURATION_MS = 50 * 60 * 1000; // Exactly 50 minutes (3,000,000 ms)

export interface CountdownState {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  progressPercent: number;
}

/**
 * Retrieves the persistent 50-minute target timestamp, or starts fresh at 50:00.
 * Automatically rolls over to a fresh 50-minute cycle when expired.
 */
export function getOrCreate50MinTargetTimestamp(): number {
  if (typeof window === 'undefined') return Date.now() + TIMER_DURATION_MS;

  try {
    const stored = localStorage.getItem(TIMER_STORAGE_KEY);
    if (stored) {
      let parsed = parseInt(stored, 10);
      if (!isNaN(parsed)) {
        if (parsed <= Date.now()) {
          const elapsedCycles = Math.floor((Date.now() - parsed) / TIMER_DURATION_MS) + 1;
          parsed = parsed + elapsedCycles * TIMER_DURATION_MS;
          localStorage.setItem(TIMER_STORAGE_KEY, parsed.toString());
        }
        return parsed;
      }
    }

    const newTarget = Date.now() + TIMER_DURATION_MS;
    localStorage.setItem(TIMER_STORAGE_KEY, newTarget.toString());
    return newTarget;
  } catch {
    return Date.now() + TIMER_DURATION_MS;
  }
}

export function calculate50MinRemaining(targetTimestamp: number): CountdownState {
  let diffMs = targetTimestamp - Date.now();

  if (diffMs <= 0) {
    targetTimestamp = Date.now() + TIMER_DURATION_MS;
    try {
      localStorage.setItem(TIMER_STORAGE_KEY, targetTimestamp.toString());
    } catch {
      // ignore
    }
    diffMs = TIMER_DURATION_MS;
  }

  const totalSeconds = Math.min(3000, Math.max(0, Math.ceil(diffMs / 1000)));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const progressPercent = Math.min(100, Math.max(0, ((TIMER_DURATION_MS - diffMs) / TIMER_DURATION_MS) * 100));

  return {
    hours,
    minutes,
    seconds,
    totalSeconds,
    progressPercent,
  };
}

/**
 * Custom React hook running an accurate 50-minute countdown timer starting from 50:00.
 */
export function useOfferCountdown(): CountdownState {
  const [targetTimestamp, setTargetTimestamp] = useState<number>(() => getOrCreate50MinTargetTimestamp());
  const [countdown, setCountdown] = useState<CountdownState>(() => calculate50MinRemaining(targetTimestamp));

  useEffect(() => {
    const update = () => {
      let currentTarget = targetTimestamp;
      if (Date.now() >= currentTarget) {
        currentTarget = Date.now() + TIMER_DURATION_MS;
        try {
          localStorage.setItem(TIMER_STORAGE_KEY, currentTarget.toString());
        } catch {
          // ignore
        }
        setTargetTimestamp(currentTarget);
      }
      setCountdown(calculate50MinRemaining(currentTarget));
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetTimestamp]);

  return countdown;
}
