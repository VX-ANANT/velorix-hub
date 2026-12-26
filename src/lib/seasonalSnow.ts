import { useEffect, useState } from "react";

/**
 * Returns true when the given date falls inside the annual winter snow window:
 * December 15 (inclusive) through January 30 (inclusive) of the following year.
 */
export function isSnowSeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  const day = date.getDate();

  return (month === 11 && day >= 15) || (month === 0 && day <= 30);
}

/**
 * SSR-safe hook that tracks whether the current local date is within
 * the annual December 15 – January 30 snow window.
 */
export function useIsSnowSeason(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const update = () => setActive(isSnowSeason(new Date()));
    queueMicrotask(update);

    // Re-check hourly in case the tab remains open across midnight boundaries.
    const interval = window.setInterval(update, 60 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, []);

  return active;
}
