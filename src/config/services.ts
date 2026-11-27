import {
  BadgeCheck,
  CalendarCheck,
  Clapperboard,
  Globe,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  name: string;
  /** Short card copy for the home page "What We Do" grid. */
  short: string;
  /** Full overview paragraph for the services page. */
  overview: string;
  /** What is included, as a scannable checklist. */
  includes: string[];
  /** Concrete benefits for doctors. */
  benefits: string[];
  /** One-line outcome statement closing each service block. */
  outcome: string;
};

export const services: Service[] = [
  {
    slug: "personal-branding",
    icon: BadgeCheck,
    name: "Personal Branding",
    short:
      "Build a recognizable professional identity that reflects your expertise and personality.",
    overview:
      "We define how you appear, speak, and connect online — a consistent professional identity that patients and peers recognize, remember, and trust. Your brand is built around your specialty, your values, and the way you practice medicine.",
    includes: [
      "Brand positioning and tone of voice",
      "Profile and page setup across platforms",
      "Visual identity direction — colors, framing, style",
      "Signature content formats built around your specialty",
      "Growth roadmap with realistic milestones",
    ],
    benefits: [
      "Stand out in your specialty, not just exist in it",
      "Become the name people recommend",
      "One consistent identity across every platform",
      "A foundation that compounds with every post",
    ],
    outcome: "A clear, credible identity that grows with your career.",
  },
  {
    slug: "video-production",
    icon: Clapperboard,
    name: "Video Production",
    short:
      "Professional doctor video shooting, editing, and short-form content production.",
    overview:
      "End-to-end production built around your schedule — we film at your chamber, clinic, or hospital with professional equipment, then handle editing and post-production until every video is ready to publish.",
    includes: [
      "On-location filming at your chamber, clinic, or hospital",
      "Professional camera, lighting, and audio setup",
      "Short-form editing for Reels, Shorts, and Facebook videos",
      "Captions, lower-thirds, and accessible subtitles",
      "Color grading, sound design, and final polish",
    ],
    benefits: [
      "Studio-quality video without leaving your practice",
      "Content that respects your time and your patients",
      "Editing that keeps viewers watching to the end",
      "Footage you own and can reuse anywhere",
    ],
    outcome: "Cinematic, publish-ready videos from your own workspace.",
  },
  {
    slug: "healthcare-awareness-content",
    icon: HeartPulse,
    name: "Healthcare Awareness Content",
    short: "Transform medical knowledge into accessible, engaging educational content.",
    overview:
      "We translate your medical knowledge into clear, accurate public education. Every script is researched, reviewed for clinical accuracy, and written in simple human language — content that informs without oversimplifying.",
    includes: [
      "Topic research with clinical accuracy review",
      "Scripts written in simple, human language",
      "Educational series and myth-busting formats",
      "Awareness campaigns for seasonal health topics",
      "Content calendars aligned to your specialty",
    ],
    benefits: [
      "Educate patients before they reach your chamber",
      "Fight misinformation with credible content",
      "Be known as a teacher, not just a prescriber",
      "Content the public genuinely shares",
    ],
    outcome: "Knowledge that travels — accurately and memorably.",
  },
  {
    slug: "social-media-management",
    icon: CalendarCheck,
    name: "Social Media Management",
    short:
      "Manage your social media presence, publishing schedule, and audience engagement.",
    overview:
      "Your pages, fully managed. Consistent publishing, thoughtful community management, and monthly reporting focused on meaningful signals — so your presence stays active while you stay focused on patients.",
    includes: [
      "Page creation, optimization, and verification guidance",
      "Monthly content calendar and publishing schedule",
      "Captions, hashtags, and posting times tuned to your audience",
      "Comment and message management with escalation guidance",
      "Monthly performance review — no vanity metrics",
    ],
    benefits: [
      "A consistently active presence without daily effort",
      "Professional responses to audience questions",
      "Zero missed publishing schedules",
      "Clear reporting focused on what actually matters",
    ],
    outcome: "A living, growing page — handled while you practice.",
  },
  {
    slug: "digital-visibility",
    icon: Globe,
    name: "Digital Visibility",
    short: "Develop a consistent online presence and help more people discover your expertise.",
    overview:
      "Strategy that compounds. We connect your content, profiles, and search presence into one coherent system, so the right people find you at the right moment — and keep finding you.",
    includes: [
      "Digital presence audit and positioning map",
      "Platform strategy prioritized for your goals",
      "Search and discovery optimization for your name and specialty",
      "Cross-platform consistency system",
      "Quarterly strategy reviews",
    ],
    benefits: [
      "Be findable when patients search your specialty",
      "One coherent presence instead of scattered profiles",
      "Strategy that adapts as platforms change",
      "Visibility that supports your professional reputation",
    ],
    outcome: "The right people, finding the right doctor — you.",
  },
];

/** Convenience lookup by slug. */
export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
