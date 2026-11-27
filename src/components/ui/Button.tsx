import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost-dark" | "ghost-light" | "inverse";
type Size = "md" | "lg";

const base =
  "group/button inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 ease-out select-none active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-lg shadow-brand-700/25 hover:bg-brand-500 hover:shadow-brand-600/35",
  "ghost-dark":
    "border border-white/15 text-white hover:border-white/40 hover:bg-white/5",
  "ghost-light":
    "border border-ink-950/15 text-ink-950 hover:border-ink-950/40 hover:bg-ink-950/5",
  inverse:
    "bg-white text-brand-800 shadow-xl shadow-black/25 hover:bg-brand-50",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base min-h-12",
};

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Forces native <a> behavior for external URLs (opens in new tab). */
  external?: boolean;
  "aria-label"?: string;
};

/**
 * The one button used everywhere — CTA links stay visually and
 * behaviorally consistent across the site.
 */
export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ...rest
}: LinkButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const isExternal = external ?? /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
