import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Consistent page-width container — one max-width rhythm across every page.
 */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}
