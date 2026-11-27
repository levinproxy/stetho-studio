"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowRight,
  Clapperboard,
  HeartPulse,
  Play,
  Stethoscope,
} from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { EcgLine } from "@/components/ui/EcgLine";
import { LinkButton } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Highlight";
import { FacebookPhone } from "@/components/home/FacebookPhone";
import { heroReels } from "@/config/reels";
import { site } from "@/config/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const floatingIcons = [
  { Icon: HeartPulse, className: "top-[16%] left-[6%] size-10 -rotate-12", duration: "11s" },
  { Icon: Stethoscope, className: "top-[8%] right-[10%] size-12 rotate-6", duration: "9s" },
  { Icon: Clapperboard, className: "bottom-[24%] left-[2%] size-11 rotate-6", duration: "13s" },
  { Icon: Play, className: "right-[4%] bottom-[30%] size-9 -rotate-6", duration: "10s" },
];

/** Each take rolls for a short moment before the monitor cuts to the next. */
const TAKE_MS = 5200;

/**
 * The camera monitor cycles through takes — like a real interview
 * session. Each clip plays once, then the next take rolls.
 */
const monitorTakes = [
  {
    id: "take04",
    src: "/videos/hero-doctor-take.mp4",
    poster: "/videos/hero-doctor-take-poster.jpg",
    take: "04",
    scene: "Chamber Setup",
    flip: true,
  },
  {
    id: "take07",
    src: "/videos/reel-ward.mp4",
    poster: "/videos/reel-ward-poster.jpg",
    take: "07",
    scene: "Ward Round",
  },
  {
    id: "take09",
    src: "/videos/doctor-patient-talk.mp4",
    poster: "/videos/doctor-patient-talk-poster.jpg",
    take: "09",
    scene: "Patient Story",
  },
];

/**
 * Hero — bright editorial opening with a live camera-monitor object:
 * a real doctor framed inside the viewfinder UI, drifting slowly like
 * rolling footage. Decorative layers stay static under reduced motion.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const [takeIndex, setTakeIndex] = useState(0);
  const take = monitorTakes[takeIndex];
  const { scrollY } = useScroll();
  const yDecor = useTransform(scrollY, [0, 600], [0, 60]);
  const yCard = useTransform(scrollY, [0, 600], [0, -36]);

  // Short takes: cut to the next clip after a few seconds.
  useEffect(() => {
    if (reduce) return;
    const timer = window.setTimeout(
      () => setTakeIndex((i) => (i + 1) % monitorTakes.length),
      TAKE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [takeIndex, reduce]);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Decorative backdrop */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: yDecor }}
        className="absolute inset-0"
      >
        <div className="absolute -top-44 right-[-12%] size-[38rem] rounded-full bg-brand-300/30 blur-[140px]" />
        <div className="absolute top-[45%] left-[-16%] size-[32rem] rounded-full bg-brand-200/35 blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-50/70 to-transparent" />

        {/* Floating medical & production icons — quiet depth */}
        {floatingIcons.map(({ Icon, className, duration }, i) => (
          <Icon
            key={i}
            className={`animate-float-slow absolute text-brand-600/15 blur-[1px] ${className}`}
            style={{ animationDuration: duration, animationDelay: `${i * 0.8}s` }}
            aria-hidden="true"
          />
        ))}
      </motion.div>

      <Container className="relative flex min-h-dvh flex-col justify-center pt-36 pb-20 lg:pt-40">
        <motion.div
          variants={reduce ? undefined : container}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
          className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
        >
          {/* Copy */}
          <div>
            <motion.p
              variants={reduce ? undefined : item}
              className="inline-flex items-center gap-2.5 rounded-full border border-brand-600/25 bg-brand-700/8 px-4 py-2 text-[11px] font-semibold tracking-[0.22em] text-brand-700 uppercase"
            >
              <Stethoscope className="size-3.5" aria-hidden="true" />
              For doctors &amp; healthcare professionals
            </motion.p>

            <motion.h1
              variants={reduce ? undefined : item}
              className="font-display mt-7 text-5xl leading-[1.04] font-semibold text-balance text-ink-950 sm:text-6xl xl:text-7xl"
            >
              Your Expertise Deserves to{" "}
              <Highlight>
                <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-brand-400 bg-clip-text text-transparent">
                  Be Seen
                </span>
                <span className="text-signal-500">.</span>
              </Highlight>
            </motion.h1>

            <motion.p
              variants={reduce ? undefined : item}
              className="mt-7 max-w-xl text-lg leading-relaxed text-ink-600"
            >
              We help <Highlight>doctors</Highlight> build their{" "}
              <Highlight>digital presence</Highlight> through{" "}
              <strong className="font-semibold text-ink-950">
                professional video production
              </strong>
              , meaningful{" "}
              <strong className="font-semibold text-ink-950">healthcare content</strong>,
              and strategic{" "}
              <strong className="font-semibold text-ink-950">
                social media management
              </strong>
              .
            </motion.p>

            <motion.div
              variants={reduce ? undefined : item}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <LinkButton href="/contact" size="lg">
                Build Your Personal Brand
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                  aria-hidden="true"
                />
              </LinkButton>
              <LinkButton href="/work" variant="ghost-light" size="lg">
                <Play className="size-4" aria-hidden="true" />
                Explore Our Work
              </LinkButton>
            </motion.div>

            <motion.p
              variants={reduce ? undefined : item}
              className="font-display mt-14 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium tracking-[0.3em] text-ink-500 uppercase"
            >
              {site.tagline
                .split(".")
                .map((part) => part.trim())
                .filter(Boolean)
                .map((part, i, arr) => (
                  <Fragment key={part}>
                    <span>{part}</span>
                    {i < arr.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-signal-500"
                      />
                    )}
                  </Fragment>
                ))}
            </motion.p>
          </div>

          {/* Production visual — camera monitor + Facebook-app phone with playing reels */}
          <motion.div
            variants={reduce ? undefined : item}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-brand-300/40 blur-3xl" />

            <motion.div
              aria-hidden="true"
              style={reduce ? undefined : { y: yCard }}
              className="overflow-hidden rounded-3xl border border-night-700/60 bg-night-800 shadow-2xl shadow-ink-950/25"
            >
              {/* viewfinder top bar */}
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
                <span className="flex items-center gap-2.5">
                  <span className="size-2.5 animate-rec rounded-full bg-signal-500" />
                  <span className="font-display text-xs font-semibold tracking-[0.28em] text-white/80">
                    REC
                  </span>
                </span>
                <span className="text-[10px] tracking-[0.22em] text-mist-400 uppercase">
                  4K · 24 FPS
                </span>
              </div>

              {/* live monitor preview — takes roll one after another */}
              <div className="relative aspect-[16/10] overflow-hidden bg-night-900">
                <video
                  key={take.id}
                  src={take.src}
                  poster={take.poster}
                  className={cn(
                    "absolute inset-0 size-full object-cover object-[50%_18%]",
                    take.flip && "-scale-x-100",
                  )}
                  autoPlay={!reduce}
                  muted
                  playsInline
                  preload="metadata"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-night-950/75 via-night-950/10 to-night-950/35" />

                {/* focus brackets */}
                <span className="absolute top-6 left-6 size-8 rounded-tl-md border-t-2 border-l-2 border-brand-300/80" />
                <span className="absolute top-6 right-6 size-8 rounded-tr-md border-t-2 border-r-2 border-brand-300/80" />
                <span className="absolute bottom-6 left-6 size-8 rounded-bl-md border-b-2 border-l-2 border-brand-300/80" />
                <span className="absolute right-6 bottom-6 size-8 rounded-br-md border-r-2 border-b-2 border-brand-300/80" />

                {/* AF chip */}
                <span className="absolute top-7 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-night-950/60 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-mist-300 backdrop-blur">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  AF LOCKED
                </span>

                {/* subject */}
                <div className="absolute inset-x-0 bottom-12 flex flex-col items-center gap-2 px-16 text-center">
                  <span className="font-display text-base font-semibold tracking-[0.32em] text-white uppercase drop-shadow-md sm:text-lg">
                    Dr. — Interview
                  </span>
                  <span className="text-[10px] tracking-[0.3em] text-white/70 uppercase">
                    Take {take.take} · {take.scene}
                  </span>
                </div>

                {/* vitals chip */}
                <span className="absolute bottom-7 left-7 flex items-center gap-1.5 rounded-full border border-white/10 bg-night-950/60 px-2.5 py-1 backdrop-blur">
                  <HeartPulse className="size-3.5 animate-heartbeat text-signal-500" />
                  <span className="text-[9px] font-semibold tracking-[0.18em] text-white/70">
                    VITALS OK
                  </span>
                </span>
              </div>

              {/* viewfinder bottom bar — live audio meter */}
              <div className="flex items-center justify-between border-t border-white/8 px-5 py-3.5">
                <span className="flex items-center gap-3">
                  <span className="text-xs tracking-[0.18em] text-mist-300 tabular-nums">
                    TC 04:18:22:07
                  </span>
                  <span className="flex h-4 items-end gap-1" aria-hidden="true">
                    {[10, 14, 16, 12, 15, 11, 14, 9].map((height, i) => (
                      <span
                        key={i}
                        className="w-1 origin-bottom animate-eq rounded-full bg-brand-400/80"
                        style={{
                          height,
                          animationDelay: `${i * 0.12}s`,
                          animationDuration: `${0.9 + (i % 3) * 0.18}s`,
                        }}
                      />
                    ))}
                  </span>
                </span>
                <span className="text-[10px] tracking-[0.22em] text-mist-400 uppercase">
                  CH 1 · LAV
                </span>
              </div>
            </motion.div>

            {/* Facebook-app phone — reels playing inside the app screen */}
            <FacebookPhone
              reels={heroReels}
              className="relative mx-auto mt-10 w-fit rotate-2 lg:absolute lg:-bottom-14 lg:-right-8 lg:mx-0 lg:mt-0 lg:rotate-6"
            />
          </motion.div>
        </motion.div>
      </Container>

      {/* Signature heartbeat divider */}
      <EcgLine tone="light" className="relative pb-8 opacity-70" />
    </section>
  );
}
