import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SocialIcon, type SocialBrand } from "@/components/ui/SocialIcon";
import { Highlight } from "@/components/ui/Highlight";
import { getService } from "@/config/services";
import { site, waLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start your branding journey with Stetho Studio — tell us about your practice, specialty, and goals, or reach us directly on WhatsApp.",
};

const nextSteps = [
  "We review your practice, specialty, and goals.",
  "We share an initial content direction for your brand.",
  "We propose a plan, schedule, and production timeline.",
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const serviceParam = typeof params.service === "string" ? params.service : undefined;
  const initialService = serviceParam ? getService(serviceParam)?.name : undefined;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s Build Your <Highlight>Digital Identity.</Highlight>
          </>
        }
        description="Tell us about your practice and your goals — we'll reply within one business day. Or skip the form and message us directly on WhatsApp."
      />

      <section className="bg-porcelain py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
            <ContactForm initialService={initialService} />

            {/* Direct contact — placeholder details from site config */}
            <aside className="flex h-full flex-col rounded-3xl border border-ink-950/8 bg-white p-7 shadow-xl shadow-ink-950/5 sm:p-10">
              <h2 className="font-display text-xl font-semibold text-ink-950">
                Reach us directly
              </h2>
              <ul className="mt-7 flex flex-col gap-5 text-sm text-ink-600">
                <li>
                  <a
                    href={site.contact.phoneHref}
                    className="flex items-start gap-3 transition-colors duration-200 hover:text-ink-950"
                  >
                    <Phone className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                    {site.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="flex items-start gap-3 transition-colors duration-200 hover:text-ink-950"
                  >
                    <Mail className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                    {site.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                  {site.contact.location}
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                  {site.contact.hours}
                </li>
              </ul>

              <a
                href={waLink("Hello Stetho Studio! I'd like to discuss building my digital presence.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
              >
                <SocialIcon brand="WhatsApp" className="size-4" aria-hidden="true" />
                Message on WhatsApp
              </a>

              <ul className="mt-8 flex gap-3" aria-label="Social media">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.name} on ${social.label}`}
                      className="inline-flex size-11 items-center justify-center rounded-xl border border-ink-950/10 text-ink-500 transition-colors duration-200 hover:border-brand-600/50 hover:text-brand-700"
                    >
                      <SocialIcon brand={social.label as SocialBrand} colored className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-ink-950/8 pt-8">
                <h3 className="font-display text-sm font-semibold tracking-[0.22em] text-ink-400 uppercase">
                  What happens next
                </h3>
                <ol className="mt-5 flex flex-col gap-4">
                  {nextSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="font-display text-lg font-semibold text-brand-700"
                      >
                        0{i + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-ink-600">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
