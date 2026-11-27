import { Compass, Search, Clapperboard, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Step = { number: string; icon: LucideIcon; title: string; copy: string };

const steps: Step[] = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    copy: "Understand your specialty, professional goals, and target audience.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Strategize",
    copy: "Develop your content direction and personal branding strategy.",
  },
  {
    number: "03",
    icon: Clapperboard,
    title: "Create",
    copy: "Shoot, edit, and produce engaging healthcare videos.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Publish & Grow",
    copy: "Manage publishing and continuously improve your digital presence.",
  },
];

export function Process() {
  return (
    <section className="bg-porcelain py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="From first conversation to a growing presence."
          description="A simple, proven workflow — you stay involved where it matters, and we carry everything else."
        />

        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.08}>
              <li className="relative border-t border-ink-950/10 pt-8">
                <span
                  aria-hidden="true"
                  className="absolute top-[-4.5px] left-0 size-2 rounded-full bg-brand-600"
                />
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl font-semibold text-ink-950/12"
                  >
                    {step.number}
                  </span>
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-700/10 text-brand-700">
                    <step.icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold text-ink-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{step.copy}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
