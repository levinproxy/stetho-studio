import { cn } from "@/lib/cn";

type EcgLineProps = {
  className?: string;
  /** "light" renders for light surfaces (faint ink trace), "dark" for dark surfaces (faint white trace). */
  tone?: "dark" | "light";
};

/**
 * Decorative ECG heartbeat line — the subtle healthcare signature used
 * as a divider. Purely presentational (aria-hidden); the dash animation
 * is disabled globally under reduced motion.
 */
export function EcgLine({ className, tone = "dark" }: EcgLineProps) {
  const baseTrace = tone === "light" ? "#0c0f1d" : "#ffffff";
  const baseOpacity = tone === "light" ? 0.1 : 0.08;
  const id = tone === "light" ? "ecg-grad-light" : "ecg-grad-dark";

  return (
    <svg
      viewBox="0 0 1200 120"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-16 w-full", className)}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3d3dff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#3d3dff" stopOpacity="0.85" />
          <stop offset="0.65" stopColor="#3d3dff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#3d3dff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Faint base trace */}
      <path
        d="M0 60 H400 l14 -30 l18 60 l18 -46 l14 16 H620 l12 -22 l16 44 l14 -34 H780 l12 12 H1200"
        stroke={baseTrace}
        strokeOpacity={baseOpacity}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bright travelling pulse */}
      <path
        d="M0 60 H400 l14 -30 l18 60 l18 -46 l14 16 H620 l12 -22 l16 44 l14 -34 H780 l12 12 H1200"
        stroke={`url(#${id})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1000}
        strokeDasharray="180 820"
        className="animate-ecg"
      />
    </svg>
  );
}
