"use client";

import {
  ArrowLeft,
  BatteryFull,
  Heart,
  MessageCircle,
  Music2,
  Play,
  Search,
  Share2,
  Signal,
  Volume2,
  VolumeX,
  Wifi,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { Reel } from "@/config/reels";
import { cn } from "@/lib/cn";

type FacebookPhoneProps = {
  reels: Reel[];
  className?: string;
};

const AUTO_ADVANCE_MS = 5200; // how long each reel stays before auto-swiping
const USER_RESUME_MS = 9000; // idle time after user interaction before auto resumes

/**
 * A phone running the MedBook app — light-mode chrome and a vertical
 * reel feed that scrolls itself: every few seconds it swipes to the
 * next reel with a smooth, human-like motion, and the snapped reel
 * autoplays (muted, looping). Real user input takes over instantly and
 * auto mode resumes after a short idle. The whole thing suspends while
 * the phone is off-screen. Fully manual under reduced motion.
 */
export function FacebookPhone({ reels, className }: FacebookPhoneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const indexRef = useRef(0);
  const inViewRef = useRef(true);
  const userHoldRef = useRef(false);
  const autoTimer = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);
  const [muted, setMuted] = useState(true);
  const [manual, setManual] = useState<boolean[]>(() => reels.map(() => false));
  const reduce = useReducedMotion();

  const clearTimers = useCallback(() => {
    if (autoTimer.current !== null) {
      window.clearInterval(autoTimer.current);
      autoTimer.current = null;
    }
    if (resumeTimer.current !== null) {
      window.clearTimeout(resumeTimer.current);
      resumeTimer.current = null;
    }
  }, []);

  const pauseAllVideos = useCallback(() => {
    videoRefs.current.forEach((video) => video?.pause());
  }, []);

  const scheduleAuto = useCallback(() => {
    if (reduce) return;
    clearTimers();
    autoTimer.current = window.setInterval(() => {
      // Never fight the user or advance while the phone is off-screen.
      if (!inViewRef.current || userHoldRef.current) return;
      indexRef.current = (indexRef.current + 1) % reels.length;
      const container = containerRef.current;
      container?.scrollTo({
        top: indexRef.current * container.clientHeight,
        behavior: "smooth",
      });
    }, AUTO_ADVANCE_MS);
  }, [clearTimers, reduce, reels.length]);

  // Feed visibility drives play/pause of the snapped reel.
  useEffect(() => {
    if (reduce) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.intersectionRatio >= 0.6) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { root: containerRef.current, threshold: [0, 0.6, 1] },
    );
    videoRefs.current.forEach((video) => video && observer.observe(video));
    return () => observer.disconnect();
  }, [reduce]);

  // Suspend the whole loop while the phone is off-screen.
  useEffect(() => {
    if (reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          pauseAllVideos();
          clearTimers();
        } else {
          scheduleAuto();
        }
      },
      { threshold: 0.15 },
    );
    if (wrapperRef.current) observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [clearTimers, pauseAllVideos, reduce, scheduleAuto]);

  // Auto-advance loop.
  useEffect(() => {
    scheduleAuto();
    return clearTimers;
  }, [clearTimers, scheduleAuto]);

  // Keep the shared mute state in sync across every video element.
  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (video) video.muted = muted;
    });
  }, [muted]);

  // Real user input takes over immediately; auto resumes after idle.
  const handleUserGesture = useCallback(() => {
    userHoldRef.current = true;
    clearTimers();
    if (resumeTimer.current === null) {
      resumeTimer.current = window.setTimeout(() => {
        resumeTimer.current = null;
        userHoldRef.current = false;
        scheduleAuto();
      }, USER_RESUME_MS);
    }
  }, [clearTimers, scheduleAuto]);

  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (container && container.clientHeight > 0) {
      indexRef.current = Math.min(
        reels.length - 1,
        Math.max(0, Math.round(container.scrollTop / container.clientHeight)),
      );
    }
  }, [reels.length]);

  const toggleManual = (index: number) => {
    const video = videoRefs.current[index];
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setManual((prev) => prev.map((v, i) => (i === index ? true : v)));
    } else {
      video.pause();
      setManual((prev) => prev.map((v, i) => (i === index ? false : v)));
    }
  };

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      {/* hardware frame */}
      <div className="relative rounded-[2.4rem] border-[5px] border-night-700 bg-night-950 p-1 shadow-2xl shadow-ink-950/40">
        {/* side buttons */}
        <span aria-hidden="true" className="absolute -right-[7px] top-24 h-9 w-[3px] rounded-full bg-night-700" />
        <span aria-hidden="true" className="absolute -right-[7px] top-36 h-12 w-[3px] rounded-full bg-night-700" />
        <span aria-hidden="true" className="absolute -left-[7px] top-28 h-11 w-[3px] rounded-full bg-night-700" />

        {/* screen — MedBook app, light mode */}
        <div
          role="region"
          aria-label="MedBook reels preview — doctor reels playing automatically, swipe to browse"
          className="relative flex h-[400px] w-48 flex-col overflow-hidden rounded-[2rem] bg-white"
        >
          {/* dynamic island */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1.5 z-20 h-3 w-12 -translate-x-1/2 rounded-full bg-black"
          />

          {/* status bar */}
          <div className="relative z-10 flex items-center justify-between px-3.5 pb-1 pt-2 text-[9px] font-semibold text-ink-950">
            <span className="tabular-nums">9:41</span>
            <span className="flex items-center gap-1">
              <Signal className="size-2.5" aria-hidden="true" />
              <Wifi className="size-2.5" aria-hidden="true" />
              <BatteryFull className="size-3" aria-hidden="true" />
            </span>
          </div>

          {/* MedBook app header */}
          <div className="relative z-10 flex items-center justify-between border-b border-ink-950/10 px-2.5 pb-1.5 pt-0.5">
            <span className="flex items-center gap-1.5 text-ink-950">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span className="text-[13px] font-extrabold tracking-tight text-facebook">
                MedBook
              </span>
            </span>
            <span className="flex items-center gap-1 text-ink-600">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute reels" : "Mute reels"}
                className="grid size-6 cursor-pointer place-items-center rounded-full transition-colors duration-200 hover:bg-ink-950/10"
              >
                {muted ? (
                  <VolumeX className="size-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="size-3.5" aria-hidden="true" />
                )}
              </button>
              <span className="grid size-6 place-items-center">
                <Search className="size-3.5" aria-hidden="true" />
              </span>
            </span>
          </div>

          {/* reels feed — auto-swipes like a user unless interacted with */}
          <div
            ref={containerRef}
            onScroll={handleScroll}
            onPointerDown={handleUserGesture}
            onWheel={handleUserGesture}
            className="relative flex-1 snap-y snap-mandatory overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reels.map((reel, i) => (
              <div key={reel.id} className="relative h-full w-full snap-start">
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={reel.video}
                  poster={reel.poster}
                  muted={muted}
                  loop
                  playsInline
                  preload="none"
                  tabIndex={-1}
                  aria-label={`${reel.label} — ${reel.meta} (placeholder stock footage)`}
                  className="size-full object-cover"
                  style={{ objectPosition: reel.objectPosition }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night-950/85 via-transparent to-night-950/25"
                />

                {/* creator caption */}
                <div className="pointer-events-none absolute bottom-3.5 left-3 right-11">
                  <p className="text-[8px] font-semibold tracking-[0.2em] text-brand-300 uppercase">
                    {reel.meta}
                  </p>
                  <p className="font-display mt-1 text-[13px] font-semibold leading-tight text-white">
                    {reel.label}
                  </p>
                  <p className="mt-0.5 text-[8px] text-white/60">Stetho Studio · Concept reel</p>
                </div>

                {/* MedBook reels action rail */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-2.5 flex flex-col items-center gap-3.5 text-white drop-shadow-md"
                >
                  <Heart className="size-4" />
                  <MessageCircle className="size-4" />
                  <Share2 className="size-4" />
                  <Music2 className="size-3.5" />
                </div>

                {/* reduced motion: explicit tap-to-play */}
                {reduce && (
                  <button
                    type="button"
                    onClick={() => toggleManual(i)}
                    aria-label={manual[i] ? `Pause ${reel.label} video` : `Play ${reel.label} video`}
                    className="absolute inset-0 flex cursor-pointer items-center justify-center"
                  >
                    {!manual[i] && (
                      <span className="flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur">
                        <Play className="ml-0.5 size-4 fill-white text-white" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
