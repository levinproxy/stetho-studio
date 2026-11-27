import { FinalCTA } from "@/components/home/FinalCTA";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { ServicesSection } from "@/components/home/ServicesSection";
import { StudioBand } from "@/components/home/StudioBand";
import { WhyUs } from "@/components/home/WhyUs";
import { Marquee } from "@/components/ui/Marquee";

const marqueeItems = [
  "Reels",
  "Shorts",
  "Facebook Video",
  "Personal Branding",
  "Healthcare Awareness",
  "Social Media Management",
  "Digital Visibility",
  "Content Strategy",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="border-y border-ink-950/8 bg-white">
        <Marquee items={marqueeItems} className="text-ink-500" />
      </div>
      <ServicesSection />
      <WhyUs />
      <Process />
      <FeaturedWork />
      <StudioBand />
      <FinalCTA />
    </>
  );
}
