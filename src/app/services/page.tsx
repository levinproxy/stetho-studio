import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Compass,
  Scissors,
  Send,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Highlight } from "@/components/ui/Highlight";
import { services } from "@/config/services";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end services for doctors: personal branding, video production, healthcare awareness content, social media management, and digital visibility.",
};

const pipeline: { icon: LucideIcon; label: string }[] = [
  { icon: Compass, label: "Strategy" },
  { icon: Video, label: "Recording" },
  { icon: Scissors, label: "Editing" },
  { icon: Send, label: "Publishing" },
  { icon: CalendarCheck, label: "Management" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            End-to-end. From <Highlight>idea to audience.</Highlight>
          </>
        }
        description="Stetho Studio is a full creative partner — from content strategy and recording to editing, publishing, and social media management. Here's what that looks like in practice."
      />

      {/* End-to-end pipeline */}
      <section className="bg-white pb-24">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-ink-950/8 bg-porcelain p-8 lg:p-10">
              <ol className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                {pipeline.map((stage) => (
                  <li key={stage.label} className="flex items-center gap-3">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-700/10 text-brand-700">
                      <stage.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-semibold tracking-[0.14em] text-ink-950 uppercase">
                      {stage.label}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-7 border-t border-ink-950/8 pt-6 text-sm text-ink-500">
                One team carries your project through every stage — no hand-offs, no
                gaps, no accountability loops.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Service detail blocks — alternating porcelain/white */}
      {services.map((service, i) => {
        const onWhite = i % 2 === 1;
        const card = onWhite
          ? "border-ink-950/8 bg-porcelain"
          : "border-ink-950/8 bg-white shadow-xl shadow-ink-950/5";

        return (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`service-${service.slug}-title`}
            className={cn(
              "scroll-mt-24 py-20 lg:py-28",
              onWhite ? "bg-white" : "bg-porcelain",
            )}
          >
            <Container>
              <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
                <div>
                  <Reveal>
                    <div className="flex items-center gap-4">
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-700/10 text-brand-700">
                        <service.icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-semibold tracking-[0.3em] text-brand-700 uppercase">
                        Service 0{i + 1}
                      </span>
                    </div>
                    <h2
                      id={`service-${service.slug}-title`}
                      className="font-display mt-7 text-3xl font-semibold text-ink-950 sm:text-4xl"
                    >
                      {service.name}
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-ink-600 sm:text-lg">
                      {service.overview}
                    </p>
                    <ul className="mt-9 grid gap-x-8 gap-y-3.5 text-ink-500 sm:grid-cols-2">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3 text-sm">
                          <span
                            aria-hidden="true"
                            className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand-600"
                          />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>

                <Reveal delay={0.1}>
                  <div className={cn("h-full rounded-3xl border p-8 lg:p-10", card)}>
                    <h3 className="font-display text-lg font-semibold text-ink-950">
                      What&apos;s included
                    </h3>
                    <ul className="mt-6 flex flex-col gap-4">
                      {service.includes.map((include) => (
                        <li key={include} className="flex items-start gap-3">
                          <Check className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                          <span className="text-sm leading-relaxed text-ink-500">{include}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 border-t border-ink-950/8 pt-8">
                      <p className="font-display text-base leading-relaxed font-medium text-ink-950">
                        {service.outcome}
                      </p>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-950/15 px-7 py-3 text-sm font-semibold text-ink-950 transition-all duration-200 hover:border-ink-950/40 hover:bg-ink-950/5 active:scale-[0.98]"
                      >
                        Discuss this service
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      <FinalCTA />
    </>
  );
}
