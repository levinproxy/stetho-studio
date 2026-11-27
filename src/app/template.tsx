"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Smooth page transition — a short crossfade on every route change.
 * Opacity only: vertical motion on page mount reads as a scroll jump.
 * Rendered static under reduced motion.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
