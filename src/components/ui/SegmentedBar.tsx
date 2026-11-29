"use client";

import React, { useEffect, useState } from "react";
import { FlowerBullet } from "@/components/ornaments/FlowerBullet";

interface SegmentedBarProps {
  label: string;
  percentage: number;
  totalSegments?: number;
  delayMs?: number;
}

/**
 * 20-segment vertical block progress bar faithful to /*04 Keahlian.
 * Animates segment-by-segment smoothly on mount while respecting prefers-reduced-motion.
 */
export function SegmentedBar({
  label,
  percentage,
  totalSegments = 20,
  delayMs = 0,
}: SegmentedBarProps) {
  const filledTarget = Math.round((percentage / 100) * totalSegments);
  const [filledCount, setFilledCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setFilledCount(filledTarget);
      return;
    }

    setFilledCount(0);
    let current = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        current += 1;
        setFilledCount(current);
        if (current >= filledTarget && intervalId) {
          clearInterval(intervalId);
        }
      }, 26);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [filledTarget, delayMs]);

  return (
    <div className="grid grid-cols-[minmax(112px,138px)_1fr_auto] items-center gap-3 sm:gap-4">
      <div className="flex items-center gap-2 min-w-0">
        <FlowerBullet className="w-3.5 h-3.5 text-coral shrink-0" />
        <span className="text-xs sm:text-[13px] text-ink-body truncate">
          {label}
        </span>
      </div>

      <div
        className="flex items-center gap-[3px] sm:gap-1"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {Array.from({ length: totalSegments }).map((_, idx) => {
          const active = idx < filledCount;
          return (
            <span
              key={idx}
              className={`h-4 sm:h-[18px] flex-1 max-w-[10px] rounded-[1px] transition-colors duration-200 ${
                active ? "bg-coral" : "bg-slot-empty"
              }`}
            />
          );
        })}
      </div>

      <span className="text-xs sm:text-[13px] font-medium text-coral tabular-nums w-9 text-right">
        {percentage}%
      </span>
    </div>
  );
}
