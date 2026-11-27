import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { EcgLine } from "@/components/ui/EcgLine";
import { Reveal } from "@/components/ui/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
};

/**
 * Shared inner-page hero — one consistent opening rhythm across
 * About, Services, Work, and Contact.
 */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="absolute -top-44 right-[-12%] size-[36rem] rounded-full bg-brand-300/25 blur-[140px]" />
      <div aria-hidden="true" className="absolute top-[30%] left-[-14%] size-[28rem] rounded-full bg-brand-200/30 blur-[120px]" />

      <Container className="relative pt-40 pb-16 lg:pt-48 lg:pb-20">
        <Reveal>
          <p className="font-display text-xs font-semibold tracking-[0.3em] text-brand-700 uppercase">
            {eyebrow}
          </p>
          <h1 className="font-display mt-5 max-w-3xl text-4xl leading-[1.08] font-semibold text-balance text-ink-950 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-600">
              {description}
            </p>
          ) : null}
        </Reveal>
      </Container>

      <EcgLine tone="light" className="relative pb-6 opacity-60" />
    </section>
  );
}
