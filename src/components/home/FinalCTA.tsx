import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EcgLine } from "@/components/ui/EcgLine";
import { LinkButton } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/Highlight";
import { PulseRings } from "@/components/ui/PulseRings";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Reveal } from "@/components/ui/Reveal";
import { waLink } from "@/config/site";

export function FinalCTA() {
  return (
    <section className="bg-white pt-4 pb-24 lg:pb-32">
      <Container>
        <Reveal>
          <div className="bg-grain relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 px-6 py-20 text-center sm:px-12 lg:py-28">
            {/* decorative depth — broadcast ripples + heartbeat trace */}
            <div
              aria-hidden="true"
              className="absolute -top-32 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-brand-400/15 blur-[120px]"
            />
            <PulseRings className="absolute inset-0" />
            <div
              aria-hidden="true"
              className="absolute inset-x-16 bottom-0 opacity-25"
            >
              <EcgLine />
            </div>

            <div className="relative">
              <p className="font-display text-xs font-semibold tracking-[0.3em] text-brand-100 uppercase">
                Let&apos;s talk
              </p>
              <h2 className="font-display mx-auto mt-5 max-w-3xl text-3xl font-semibold text-balance text-white sm:text-5xl sm:leading-[1.12]">
                Let&apos;s Make Your Expertise{" "}
                <Highlight tone="white">More Visible.</Highlight>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-brand-100/90">
                Your knowledge can make a difference. Let&apos;s help more people
                discover it.
              </p>
              <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
                <LinkButton href="/contact" variant="inverse" size="lg">
                  Start Your Branding Journey
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
                    aria-hidden="true"
                  />
                </LinkButton>
                <LinkButton
                  href={waLink(
                    "Hello Stetho Studio! I'd like to start my branding journey.",
                  )}
                  variant="ghost-dark"
                  size="lg"
                >
                  <SocialIcon brand="WhatsApp" className="size-4" aria-hidden="true" />
                  WhatsApp Us
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
