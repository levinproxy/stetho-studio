"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type HighlightProps = {
  children: ReactNode;
  /** Stroke color — brand blue on light surfaces, white on dark panels. */
  tone?: "brand" | "white";
  className?: string;
};

const strokeColors = { brand: "%231717f2", white: "%23ffffff" } as const;

/**
 * Hand-drawn-style curved underline for eye-catching words.
 *
 * The curve is painted as the span's own background-image, sized
 * `100% × 0.3em` — so it spans the full text width at every font size
 * and screen (the previous absolutely-positioned SVG could render short
 * at large sizes). It wipes in left-to-right when scrolled into view;
 * fully drawn immediately under reduced motion.
 */
export function Highlight({ children, tone = "brand", className }: HighlightProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { rootMargin: "-40px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={cn(
        "inline-block bg-no-repeat bg-left-bottom pb-[0.14em] -mb-[0.14em] transition-[background-size] duration-500 delay-200 ease-out",
        drawn ? "bg-[length:100%_0.3em]" : "bg-[length:0%_0.3em]",
        className,
      )}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 24' preserveAspectRatio='none'%3E%3Cpath d='M4 14 Q110 5 216 11' fill='none' stroke='${strokeColors[tone]}' stroke-opacity='${tone === "white" ? "0.9" : "1"}' stroke-width='8' stroke-linecap='round'/%3E%3C/svg%3E")`,
      }}
    >
      {children}
    </span>
  );
}
