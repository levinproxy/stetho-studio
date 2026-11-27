import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  /** "light" for light surfaces (default), "dark" for night sections. */
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Eyebrow + title + description block — one typographic rhythm for
 * every section heading on the site.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "font-display text-xs font-medium tracking-[0.28em] uppercase",
          tone === "light" ? "text-brand-700" : "text-brand-300",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]",
          tone === "light" ? "text-ink-950" : "text-white",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg",
            align === "center" && "mx-auto",
            tone === "light" ? "text-ink-500" : "text-mist-400",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
