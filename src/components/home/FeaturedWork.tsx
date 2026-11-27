import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioItems } from "@/config/portfolio";

const featuredIds = [
  "cardiology-rhythm-talks",
  "dermatology-skin-sense",
  "pediatrics-big-questions",
  "gynecology-ask-her-health",
  "orthopedics-move-without-fear",
  "ent-clear-signals",
];

export function FeaturedWork() {
  const featured = featuredIds
    .map((id) => portfolioItems.find((item) => item.id === id))
    .filter((item): item is (typeof portfolioItems)[number] => Boolean(item));

  return (
    <section className="bg-white py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Featured Work"
            title="Stories we craft frame by frame."
            description="A look at the formats we produce for doctors — concept previews until real client work ships."
          />
          <Reveal delay={0.15}>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-950/15 px-6 py-2.5 text-sm font-semibold text-ink-950 transition-colors duration-200 hover:border-ink-950/40 hover:bg-ink-950/5"
            >
              View all work
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {featured.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 0.06}
              className={item.orientation === "landscape" ? "md:col-span-2" : ""}
            >
              <Link
                href="/work"
                aria-label={`${item.title} — ${item.specialty} ${item.format.toLowerCase()} (concept preview)`}
                className={`group relative block overflow-hidden rounded-3xl border border-ink-950/8 shadow-sm shadow-ink-950/5 transition-all duration-200 hover:border-brand-600/35 hover:shadow-lg hover:shadow-ink-950/10 ${
                  item.orientation === "landscape" ? "aspect-[8/5]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={item.poster}
                  alt={item.posterAlt}
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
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
                  <span className="flex size-14 items-center justify-center rounded-full border border-brand-400/40 bg-brand-600/90 opacity-0 shadow-lg shadow-brand-700/40 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                    <Play className="ml-0.5 size-5 fill-white text-white" aria-hidden="true" />
                  </span>
                </span>

                <span className="absolute inset-x-0 bottom-0 block p-5">
                  <span className="font-display block text-lg font-semibold text-white">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs text-mist-300">
                    {item.specialty} · Concept preview
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-ink-500">
            Posters above are concept placeholders — detailed case studies publish here
            as client work ships.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
