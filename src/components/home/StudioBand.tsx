import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cards = [
  {
    src: "/images/photos/doctor-hospital.jpg",
    alt: "Surgical team working under operating lights — placeholder photography",
    chip: "On location",
    caption: "Filmed in the real environments where you practice — chamber, clinic, or OT.",
  },
  {
    src: "/images/photos/editing-suite.jpg",
    alt: "Professional video editing timeline on a monitor — placeholder photography",
    chip: "Post-production",
    caption: "Every frame cut with intent — pacing, color, sound, and clinical clarity.",
  },
  {
    src: "/images/photos/doctor-tablet.jpg",
    alt: "Doctor engaging with a smartphone — placeholder photography",
    chip: "Digital first",
    caption: "Formatted for the feeds where your patients already spend their time.",
  },
];

/**
 * Studio band — the production pipeline as a cinematic photo triptych:
 * where the work happens, how it's crafted, and where it lands.
 */
export function StudioBand() {
  return (
    <section className="bg-porcelain py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Inside the Studio"
          title="Where medicine meets media."
          description="One team that understands both sides — clinical credibility and content craft. This is how your expertise becomes video."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {cards.map((card, i) => (
            <Reveal key={card.src} delay={i * 0.08} className="h-full">
              <figure className="group relative aspect-[4/3] h-full overflow-hidden rounded-3xl border border-ink-950/8 shadow-sm shadow-ink-950/5 transition-all duration-200 hover:border-brand-600/35 hover:shadow-lg hover:shadow-ink-950/10">
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-night-950/85 via-night-950/15 to-transparent"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-ink-950 uppercase backdrop-blur">
                  {card.chip}
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm leading-snug font-medium text-white">
                  {card.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-ink-500">
            Placeholder photography — replaced with your own production stills as
            work begins.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
