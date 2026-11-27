import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { PortfolioGrid } from "@/components/work/PortfolioGrid";
import { Highlight } from "@/components/ui/Highlight";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore Stetho Studio's healthcare video production formats — reel series, shorts, interviews, and awareness campaigns for doctors across specialties.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title={
          <>
            Healthcare stories, <Highlight>produced properly.</Highlight>
          </>
        }
        description="Reel series, shorts, interviews, and campaigns — built for doctors across specialties. Browse the formats below; previews are original concepts until client case studies publish."
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <PortfolioGrid />
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
