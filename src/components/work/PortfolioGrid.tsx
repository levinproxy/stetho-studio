"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LinkButton } from "@/components/ui/Button";
import type { PortfolioItem } from "@/config/portfolio";
import { portfolioItems, portfolioSpecialties } from "@/config/portfolio";
import { cn } from "@/lib/cn";

const filters = ["All", ...portfolioSpecialties];

/**
 * Filterable portfolio grid with a video-preview modal.
 * Modal behavior: Esc / backdrop click to close, focus moves in on open,
 * returns to the trigger on close, and Tab is trapped inside the dialog.
 */
export function PortfolioGrid() {
  const [filter, setFilter] = useState<string>("All");
  const [active, setActive] = useState<PortfolioItem | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const [previewPlaying, setPreviewPlaying] = useState(true);

  const visible =
    filter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.specialty === filter);

  const openItem = (item: PortfolioItem) => {
    lastTrigger.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActive(item);
  };

  const closeItem = useCallback(() => setActive(null), []);

  // Reset the preview player whenever a different item opens.
  useEffect(() => {
    setPreviewPlaying(true);
  }, [active]);

  const togglePreview = () => {
    const video = previewVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPreviewPlaying(true);
    } else {
      video.pause();
      setPreviewPlaying(false);
    }
  };

  useEffect(() => {
    if (!active) {
      // Return focus to the card that opened the dialog.
      lastTrigger.current?.focus();
      lastTrigger.current = null;
      return;
    }
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeItem();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, closeItem]);

  return (
    <>
      {/* Specialty filters */}
      <div role="group" aria-label="Filter projects by medical specialty" className="flex flex-wrap gap-2.5">
        {filters.map((specialty) => {
          const selected = filter === specialty;
          return (
            <button
              key={specialty}
              type="button"
              onClick={() => setFilter(specialty)}
              aria-pressed={selected}
              className={cn(
                "min-h-11 cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-200",
                selected
                  ? "border-brand-600 bg-brand-700/10 text-ink-950"
                  : "border-ink-950/12 text-ink-500 hover:border-ink-950/35 hover:text-ink-950",
              )}
            >
              {specialty}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div layout className="mt-10 grid gap-5 md:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={item.orientation === "landscape" ? "md:col-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => openItem(item)}
                aria-haspopup="dialog"
                aria-label={`Preview ${item.title} — ${item.specialty} ${item.format.toLowerCase()}`}
                className={cn(
                  "group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-ink-950/8 text-left shadow-sm shadow-ink-950/5 transition-all duration-200 hover:border-brand-600/35 hover:shadow-lg hover:shadow-ink-950/10",
                  item.orientation === "landscape" ? "aspect-[8/5]" : "aspect-[4/5]",
                )}
              >
                <Image
                  src={item.poster}
                  alt={item.posterAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-night-950/90 via-night-950/20 to-brand-900/25"
                />
                <span className="absolute top-4 left-4 rounded-full border border-white/10 bg-night-950/70 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur">
                  {item.format} · {item.duration}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  {item.video && (
                    <span className="flex size-14 items-center justify-center rounded-full border border-brand-400/40 bg-brand-600/90 opacity-0 shadow-lg shadow-brand-700/40 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                      <Play className="ml-0.5 size-5 fill-white text-white" aria-hidden="true" />
                    </span>
                  )}
                </span>
                <span className="absolute inset-x-0 bottom-0 block p-5">
                  <span className="font-display block text-lg font-semibold text-white">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs text-mist-300">
                    {item.specialty} · Concept preview
                  </span>
                </span>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Announce filter results for screen readers */}
      <p aria-live="polite" className="mt-6 text-sm text-ink-500">
        Showing {visible.length} concept {visible.length === 1 ? "preview" : "previews"}
        {filter !== "All" ? ` in ${filter}` : ""} — client case studies publish as work
        ships.
      </p>

      {/* Preview modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
            onClick={closeItem}
          >
            <div aria-hidden="true" className="absolute inset-0 bg-night-950/85 backdrop-blur-md" />

            <motion.div
              key="dialog"
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="work-modal-title"
              initial={reduce ? false : { opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 bg-night-900 shadow-2xl"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={closeItem}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-night-950/70 text-white backdrop-blur transition-colors duration-200 hover:bg-night-950"
              >
                <X className="size-5" aria-hidden="true" />
              </button>

              <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                {/* Preview — plays placeholder footage when the item has a video */}
                <div className="relative aspect-[16/10] bg-night-950 md:aspect-auto md:min-h-[420px]">
                  {active.video ? (
                    <>
                      <video
                        ref={previewVideoRef}
                        key={active.video}
                        src={active.video}
                        poster={active.poster}
                        className="absolute inset-0 size-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={`Playing: ${active.title} — ${active.specialty} concept footage`}
                      />
                      {/* brand-blue play/pause control */}
                      <button
                        type="button"
                        onClick={togglePreview}
                        aria-label={previewPlaying ? `Pause ${active.title} preview` : `Play ${active.title} preview`}
                        className="absolute right-4 bottom-4 z-10 inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-700/40 transition-colors duration-200 hover:bg-brand-500"
                      >
                        {previewPlaying ? (
                          <Pause className="size-4 fill-white" aria-hidden="true" />
                        ) : (
                          <Play className="ml-0.5 size-4 fill-white" aria-hidden="true" />
                        )}
                      </button>
                    </>
                  ) : (
                    <Image
                      src={active.poster}
                      alt={active.posterAlt}
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-night-950/70 to-transparent"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-night-950/70 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur">
                    {active.video ? "Preview footage" : "Concept preview"}
                  </span>
                </div>

                {/* Details */}
                <div className="p-7 lg:p-10">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium tracking-[0.18em] text-brand-300 uppercase">
                    <span>{active.format}</span>
                    <span aria-hidden="true" className="size-1 rounded-full bg-brand-300/60" />
                    <span>{active.duration}</span>
                    <span aria-hidden="true" className="size-1 rounded-full bg-brand-300/60" />
                    <span>{active.specialty}</span>
                  </p>
                  <h3
                    id="work-modal-title"
                    className="font-display mt-4 text-2xl font-semibold text-white"
                  >
                    {active.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-mist-300 lg:text-base">
                    {active.description}
                  </p>

                  <h4 className="mt-7 text-xs font-semibold tracking-[0.22em] text-mist-400 uppercase">
                    Deliverables
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {active.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-mist-200"
                      >
                        {deliverable}
                      </li>
                    ))}
                  </ul>

                  <LinkButton href="/contact" className="mt-9">
                    Discuss a project like this
                    <ArrowRight
                      className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </LinkButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
