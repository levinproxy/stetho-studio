"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  /** Delay in seconds — use ~0.06 steps for grid staggers. */
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  className?: string;
};

/**
 * Scroll-triggered reveal — fades and lifts content into view once.
 * Motion timing follows the shared site rhythm; rendered fully static
 * (final state, no animation) for users who prefer reduced motion.
 */
export function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
