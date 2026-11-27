import {
  CalendarCheck,
  Clapperboard,
  Handshake,
  MessagesSquare,
  NotebookPen,
  Stethoscope,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Highlight";

type Reason = { icon: LucideIcon; title: string; copy: string };

const reasons: Reason[] = [
  {
    icon: Stethoscope,
    title: "Healthcare-focused creative team",
    copy: "We speak both languages — medicine and media — with workflows built on healthcare communication.",
  },
  {
    icon: Clapperboard,
    title: "Professional video production",
    copy: "Professional cameras, lighting, and sound — brought to your chamber, clinic, or hospital.",
  },
  {
    icon: NotebookPen,
    title: "Content around doctors' expertise",
    copy: "Every script starts from your knowledge and is reviewed for accuracy. Nothing is invented.",
  },
  {
    icon: CalendarCheck,
    title: "Consistent social media management",
    copy: "Your pages stay active and consistent, week after week — without you chasing anyone.",
  },
  {
    icon: MessagesSquare,
    title: "Authentic & educational storytelling",
    copy: "No hype and no exaggeration — stories built to inform first, and to build trust along the way.",
  },
  {
    icon: Handshake,
    title: "One dedicated creative partner",
    copy: "One team that knows your brand, your voice, and your goals — end to end.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Why Stetho Studio?"
              title={
                <>
                  Built for medicine. <Highlight>Driven by story.</Highlight>
                </>
              }
              description="Most agencies treat healthcare like any other niche. We don't. Every workflow — scripting, filming, editing, publishing — is designed around clinical schedules, professional credibility, and medical accuracy."
            />
            <Reveal delay={0.15}>
              <p className="mt-8 text-base leading-relaxed text-ink-500">
                You bring the expertise. We bring the craft, the consistency, and the
                strategy to make sure the right people see it.
              </p>
              <LinkButton href="/contact" variant="ghost-light" size="lg" className="mt-9">
                Discuss your goals
              </LinkButton>
            </Reveal>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 0.06}>
                <div className="flex gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-700/10 text-brand-700">
                    <reason.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink-950">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">
                      {reason.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
