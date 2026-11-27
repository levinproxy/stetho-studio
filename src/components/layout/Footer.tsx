import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SocialIcon, type SocialBrand } from "@/components/ui/SocialIcon";
import { site, waLink } from "@/config/site";
import { services } from "@/config/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-950/8 bg-porcelain">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 text-center sm:text-left lg:grid-cols-[1.5fr_1fr_1.2fr_1.3fr]">
          {/* Brand */}
          <div>
            <Link href="/" aria-label={`${site.name} — home`} className="inline-flex">
              <Image
                src="/logo/logo.svg"
                alt={`${site.name} logo`}
                width={452}
                height={219}
                className="w-60 max-w-full"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500">
              A creative media and personal branding agency dedicated to healthcare
              professionals — helping doctors become visible, trusted, and heard.
            </p>
            <ul className="mt-6 flex justify-center gap-3 sm:justify-start" aria-label="Social media">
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
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className="font-display text-xs font-semibold tracking-[0.28em] text-ink-400 uppercase">
              Explore
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-600 transition-colors duration-200 hover:text-ink-950"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="font-display text-xs font-semibold tracking-[0.28em] text-ink-400 uppercase">
              Services
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-ink-600 transition-colors duration-200 hover:text-ink-950"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact — placeholder details from site config */}
          <div>
            <h2 className="font-display text-xs font-semibold tracking-[0.28em] text-ink-400 uppercase">
              Contact
            </h2>
            <ul className="mt-5 flex flex-col items-center gap-3.5 text-sm text-ink-600 sm:items-start">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                {site.contact.location}
              </li>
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
                <Clock className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                {site.contact.hours}
              </li>
            </ul>
            <a
              href={waLink("Hello Stetho Studio! I'd like to discuss building my digital presence.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-950/15 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors duration-200 hover:border-whatsapp hover:text-whatsapp"
            >
              <SocialIcon brand="WhatsApp" className="size-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </Container>

      {/* Oversized brand wordmark — the full stop of the page */}
      <div aria-hidden="true" className="overflow-hidden px-3 pb-2">
        <p className="font-display bg-gradient-to-r from-brand-700 via-brand-600 to-brand-400 bg-clip-text text-center text-[clamp(3.5rem,11.5vw,11rem)] leading-[0.9] font-bold tracking-tight text-transparent select-none">
          {site.name}
        </p>
      </div>

      <div className="border-t border-ink-950/8">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-sm text-ink-500">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-display text-xs tracking-[0.22em] text-ink-400 uppercase">
            {site.tagline}
          </p>
        </Container>
      </div>
    </footer>
  );
}
