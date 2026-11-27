import type { Metadata } from "next";
import {
  Eye,
  HeartHandshake,
  Lightbulb,
  MessagesSquare,
  PenTool,
  ShieldCheck,
  Target,
} from "lucide-react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { StethoscopeDraw } from "@/components/ui/StethoscopeDraw";
import { Highlight } from "@/components/ui/Highlight";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story, mission, vision, and values of Stetho Studio — a creative media agency bridging medical expertise and modern digital communication.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Bringing Healthcare Expertise to the <Highlight>Digital World.</Highlight>
          </>
        }
        description="Stetho Studio exists to close the gap between the people who know the most about health and the audiences who need to hear from them."
      />

      {/* Story */}
      <section className="overflow-hidden bg-porcelain py-24 lg:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="A bridge between medicine and modern media."
              />
              <Reveal delay={0.1}>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-600">
                  <p>
                    Stetho Studio began with a simple observation: the people who know
                    the most about health are often the least visible online. Misleading
                    content travels fast, while credible voices stay quiet — not for
                    lack of knowledge, but for lack of time, tools, and support.
                  </p>
                  <p>
                    We started this studio to change that. A creative team dedicated
                    exclusively to healthcare professionals — handling the cameras, the
                    scripts, the editing, and the publishing, so doctors can do what
                    they do best while their expertise reaches the people who need it.
                  </p>
                  <p>
                    Today, we work as a long-term creative partner: part production
                    studio, part brand strategist, part digital presence manager. We
                    don&apos;t simply create videos. We help doctors build their digital
                    identity.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 -z-10 rounded-[3rem] bg-brand-200/50 blur-2xl"
                />
                <div className="rounded-[2.5rem] border border-ink-950/8 bg-white p-12 shadow-xl shadow-ink-950/5">
                  <Image
                    src="/logo/logo.svg"
                    alt="The Stetho Studio logo — a camera fused with a stethoscope, symbolizing healthcare storytelling"
                    width={452}
                    height={219}
                    className="mx-auto h-auto w-full max-w-sm"
                  />
                  <p className="font-display mt-8 text-center text-xs font-semibold tracking-[0.28em] text-ink-500 uppercase">
                    Care. Create. Connect.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mission, Vision, Values & Approach */}
      <section className="bg-white py-24 lg:py-32">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col rounded-3xl border border-ink-950/8 bg-porcelain p-9 transition-colors duration-200 hover:border-brand-600/35 lg:p-11">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-700/10 text-brand-700">
                  <Target className="size-6" aria-hidden="true" />
                </span>
                <h2 className="font-display mt-7 text-2xl font-semibold text-ink-950">
                  Our Mission
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  To help healthcare professionals communicate their knowledge, educate
                  communities, build trust, and become more visible in the digital
                  world.
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="flex h-full flex-col rounded-3xl border border-ink-950/8 bg-porcelain p-9 transition-colors duration-200 hover:border-brand-600/35 lg:p-11">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-700/10 text-brand-700">
                  <Eye className="size-6" aria-hidden="true" />
                </span>
                <h2 className="font-display mt-7 text-2xl font-semibold text-ink-950">
                  Our Vision
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  A digital world where accurate medical knowledge travels as fast as
                  misinformation — led by the professionals who understand it best.
                </p>
              </article>
            </Reveal>
          </div>

          {/* Values */}
          <div className="mt-24">
            <SectionHeading
              eyebrow="Our Values"
              title="What we refuse to compromise."
              description="Four principles guide every script we write, every frame we shoot, and every page we manage."
            />
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <Value
                icon={Lightbulb}
                title="Clarity First"
                copy="Medical knowledge only matters if people can understand it. Simple language is a discipline, not a shortcut."
              />
              <Value
                icon={ShieldCheck}
                title="Integrity Always"
                copy="No hype, no fear-mongering, no exaggerated claims. Accuracy is reviewed before anything is published."
              />
              <Value
                icon={PenTool}
                title="Craft Over Shortcuts"
                copy="Proper scripting, real production value, and deliberate editing — quality that reflects on your profession."
              />
              <Value
                icon={HeartHandshake}
                title="True Partnership"
                copy="We work alongside doctors, respecting their time, their voice, and their clinical judgment."
              />
            </div>
          </div>

          {/* Approach to healthcare storytelling */}
          <div className="mt-24">
            <div className="flex flex-col items-center gap-4 text-center">
              <StethoscopeDraw className="mx-auto" />
              <SectionHeading
                align="center"
                eyebrow="Our Approach"
                title="How we tell healthcare stories."
                description="Healthcare storytelling is a responsibility. Our approach keeps it accurate, human, and trustworthy."
              />
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              <Approach
                step="01"
                icon={ShieldCheck}
                title="Start with the science"
                copy="Every piece begins with your expertise — researched, structured, and reviewed for clinical accuracy before a single frame is shot."
              />
              <Approach
                step="02"
                icon={MessagesSquare}
                title="Make it human"
                copy="We translate medical language into everyday conversation, using real scenarios and clear visuals people can relate to."
              />
              <Approach
                step="03"
                icon={HeartHandshake}
                title="Earn the trust"
                copy="We build credibility the slow way — consistent, honest content that reflects the way you actually practice."
              />
            </div>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}

function Value({ icon: Icon, title, copy }: { icon: LucideIcon; title: string; copy: string }) {
  return (
    <Reveal className="h-full">
      <article className="h-full rounded-3xl border border-ink-950/8 bg-porcelain p-7 transition-colors duration-200 hover:border-brand-600/35">
        <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-700/10 text-brand-700">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <h3 className="font-display mt-6 text-lg font-semibold text-ink-950">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">{copy}</p>
      </article>
    </Reveal>
  );
}

function Approach({
  step,
  icon: Icon,
  title,
  copy,
}: {
  step: string;
  icon: LucideIcon;
  title: string;
  copy: string;
}) {
  return (
    <Reveal className="h-full">
      <article className="h-full rounded-3xl border border-ink-950/8 bg-porcelain p-8 transition-colors duration-200 hover:border-brand-600/35">
        <div className="flex items-center justify-between">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-700/10 text-brand-700">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span aria-hidden="true" className="font-display text-4xl font-semibold text-ink-950/10">
            {step}
          </span>
        </div>
        <h3 className="font-display mt-6 text-lg font-semibold text-ink-950">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">{copy}</p>
      </article>
    </Reveal>
  );
}
