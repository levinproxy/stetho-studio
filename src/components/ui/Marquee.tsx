import { cn } from "@/lib/cn";

type MarqueeProps = {
  items: string[];
  className?: string;
  /** Surface color the strip sits on — used for the edge fades. */
  fade?: "white" | "porcelain";
};

/**
 * Slow single-row ticker for decorative strips. Content is duplicated
 * once for the seamless -50% loop; it pauses on hover and renders as a
 * static strip under reduced motion (handled by the global CSS net).
 */
export function Marquee({ items, className, fade = "white" }: MarqueeProps) {
  const row = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center" aria-hidden={keyPrefix === "b" ? true : undefined}>
      {items.map((item, i) => (
        <span
          key={`${keyPrefix}-${i}`}
          className="font-display flex items-center gap-6 pr-6 text-sm font-medium tracking-[0.22em] whitespace-nowrap uppercase sm:text-base"
        >
          <span aria-hidden={keyPrefix === "a" ? true : undefined}>{item}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-600/70" />
        </span>
      ))}
    </div>
  );

  const fadeFrom = fade === "porcelain" ? "from-porcelain" : "from-white";

  return (
    <div
      className={cn(
        "group/marquee relative overflow-hidden py-5 select-none",
        className,
      )}
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r to-transparent sm:w-28",
          fadeFrom,
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l to-transparent sm:w-28",
          fadeFrom,
        )}
      />
      <div className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
