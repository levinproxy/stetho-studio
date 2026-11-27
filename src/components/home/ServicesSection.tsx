import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Highlight } from "@/components/ui/Highlight";
import { services } from "@/config/services";

export function ServicesSection() {
  return (
    <section className="bg-porcelain py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                One <Highlight>creative partner</Highlight> for your entire{" "}
                <Highlight>digital presence.</Highlight>
              </>
            }
            description="From the first strategy conversation to day-to-day publishing — we handle the full pipeline so you can stay focused on your patients."
          />
          <Reveal delay={0.15}>
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-950/15 px-6 py-2.5 text-sm font-semibold text-ink-950 transition-colors duration-200 hover:border-ink-950/40 hover:bg-ink-950/5"
            >
              All services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, i) => (
            <Reveal
              key={service.slug}
              delay={i * 0.06}
              className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <article className="group flex h-full flex-col rounded-3xl border border-ink-950/8 bg-white p-7 shadow-sm shadow-ink-950/5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-600/35 hover:shadow-lg hover:shadow-ink-950/8">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-700/10 text-brand-700">
                  <service.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-6 text-xl font-semibold text-ink-950">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {service.short}
                </p>
                <Link
                  href={`/services#${service.slug}`}
                  aria-label={`Learn more about ${service.name}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-600"
                >
                  Learn more
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
