"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LinkButton } from "@/components/ui/Button";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever navigation happens.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Scroll lock + Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl px-3 transition-all duration-300 sm:px-6">
        {/* Pill sits above the mobile overlay so the toggle stays reachable */}
        <div
          className={cn(
            "relative z-50 flex w-full flex-nowrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:gap-6 sm:py-3 sm:px-5",
            scrolled
              ? "mt-2 border-ink-950/8 bg-white/85 shadow-xl shadow-ink-950/8 backdrop-blur-xl sm:mt-3"
              : "mt-3 border-ink-950/5 bg-white/60 backdrop-blur-md sm:mt-6",
          )}
        >
          <Link href="/" aria-label={`${site.name} — home`} className="flex shrink-0 items-center">
            <Image
              src="/logo/logo.svg"
              alt={`${site.name} logo`}
              width={452}
              height={219}
              priority
              className="h-[clamp(2.75rem,3.875rem-1.15vw,3.5rem)] w-auto"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-200",
                  isActive(item.href) ? "text-ink-950" : "text-ink-500 hover:text-ink-950",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-600 transition-transform duration-200",
                    isActive(item.href) ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Compact label + padding on phones so CTA, logo and toggle
               all fit; full label from sm up. */}
            <LinkButton
              href="/contact"
              size="md"
              className="max-sm:px-4 max-sm:text-[13px]"
            >
              <span className="max-sm:hidden">Build Your Brand</span>
              <span className="hidden max-sm:inline">Let&apos;s Talk</span>
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                aria-hidden="true"
              />
            </LinkButton>
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-ink-950/10 text-ink-950 transition-colors duration-200 hover:bg-ink-950/5"
              >
                {open ? (
                  <X className="size-5" aria-hidden="true" />
                ) : (
                  <Menu className="size-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-white/95 pt-28 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-y-auto px-6 pb-10">
              <ul className="flex flex-col gap-2">
                {site.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.25 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "font-display flex min-h-14 items-center justify-between rounded-2xl px-4 text-2xl font-semibold transition-colors",
                        isActive(item.href)
                          ? "bg-ink-950/5 text-ink-950"
                          : "text-ink-600 hover:text-ink-950",
                      )}
                    >
                      {item.label}
                      <ArrowRight className="size-5 text-brand-600" aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 px-1">
                <LinkButton href="/contact" size="lg" className="w-full">
                  Build Your Personal Brand
                </LinkButton>
                <p className="mt-6 text-sm text-ink-500">
                  {site.contact.location} · {site.contact.hours}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
