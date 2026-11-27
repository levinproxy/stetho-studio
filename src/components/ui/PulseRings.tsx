/**
 * Expanding broadcast ripples — the "make expertise visible" metaphor.
 * Doubles as an ultrasound-style medical motif. Decorative only
 * (aria-hidden); under reduced motion the rings freeze as a static
 * frame via the global CSS net.
 */
export function PulseRings({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center ${className ?? ""}`}
    >
      {[0, 1.2, 2.4].map((delay) => (
        <span
          key={delay}
          className="absolute size-[30rem] animate-pulse-ring rounded-full border-2 border-white/25 sm:size-[38rem]"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
