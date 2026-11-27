"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

/**
 * A stethoscope that draws itself in when scrolled into view — the
 * signature healthcare moment for editorial sections. Decorative
 * (aria-hidden); rendered fully drawn under reduced motion.
 */
export function StethoscopeDraw({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  const draw = (delay: number, duration: number) => ({
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, margin: "-60px" },
    transition: { delay, duration, ease: "easeInOut" as const },
  });

  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      aria-hidden="true"
      className={cn("w-44 text-brand-600", className)}
    >
      {/* Left ear tube */}
      <motion.path
        d="M28 18 C32 34 42 46 56 52"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        {...draw(0, 0.45)}
      />
      {/* Right ear tube */}
      <motion.path
        d="M54 8 C55 26 55 40 56 52"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        {...draw(0.12, 0.45)}
      />
      {/* Main tube sweeping down to the chest piece */}
      <motion.path
        d="M56 52 C82 70 98 66 118 82 C140 98 152 108 155 124"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        {...draw(0.45, 0.9)}
      />
      {/* Chest piece */}
      <motion.circle
        cx="155"
        cy="133"
        r="9"
        stroke="currentColor"
        strokeWidth="4"
        pathLength={1}
        {...draw(1.3, 0.4)}
      />
      <motion.circle
        cx="155"
        cy="133"
        r="3"
        fill="currentColor"
        {...draw(1.55, 0.25)}
      />
    </svg>
  );
}
