/**
 * Portfolio configuration.
 *
 * All items below are REALISTIC PLACEHOLDER concepts — no real clients,
 * results, or testimonials are claimed anywhere. Replace with actual
 * case studies as client work ships.
 */

export type PortfolioFormat =
  | "Reel Series"
  | "Shorts"
  | "Interview Format"
  | "Awareness Campaign"
  | "Educational Series";

export type PortfolioItem = {
  id: string;
  title: string;
  specialty: string;
  format: PortfolioFormat;
  /** portrait → 9:12 card, landscape → 16:10 card spanning two columns */
  orientation: "portrait" | "landscape";
  duration: string;
  description: string;
  deliverables: string[];
  poster: string;
  posterAlt: string;
  /** Placeholder preview footage — plays in the work modal when present. */
  video?: string;
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "cardiology-rhythm-talks",
    title: "Rhythm Talks",
    specialty: "Cardiology",
    format: "Reel Series",
    orientation: "portrait",
    duration: "0:58",
    description:
      "A short-form series translating heart-health essentials into 60-second reels patients actually finish — warning signs, prevention habits, and myth-busting in plain language.",
    deliverables: ["Concept", "Chamber shoot", "Scripting", "Editing", "Publishing"],
    poster: "/images/photos/heart-model.jpg",
    posterAlt:
      "Anatomical heart model — concept poster for a cardiology reel series",
    video: "/videos/reel-heartbeat.mp4",
  },
  {
    id: "dermatology-skin-sense",
    title: "Skin Sense",
    specialty: "Dermatology",
    format: "Reel Series",
    orientation: "portrait",
    duration: "0:45",
    description:
      "Myth-busting skincare reels that separate marketing from medicine — quick, calm, and clinically grounded answers to the questions patients ask most.",
    deliverables: ["Concept", "Scripting", "Studio shoot", "Editing"],
    poster: "/images/posters/dermatology.svg",
    posterAlt: "Concept poster for a dermatology reel series with concentric ring motifs",
  },
  {
    id: "pediatrics-big-questions",
    title: "Little Bodies, Big Questions",
    specialty: "Pediatrics",
    format: "Educational Series",
    orientation: "landscape",
    duration: "3:20",
    description:
      "Parent-guided explainer episodes on the questions every new parent types at 2 a.m. — fever, feeding, sleep, and milestones, answered with warmth and evidence.",
    deliverables: ["Series format design", "Chamber shoot", "Scripting", "Editing", "Publishing"],
    poster: "/images/posters/pediatrics.svg",
    posterAlt: "Concept poster for a pediatric educational series with a soft wave motif",
  },
  {
    id: "dental-gentle-chair",
    title: "The Gentle Chair",
    specialty: "Dentistry",
    format: "Awareness Campaign",
    orientation: "portrait",
    duration: "0:52",
    description:
      "A dental-anxiety awareness campaign pairing honest chair-side conversations with practical aftercare tips — designed to make the first appointment feel less frightening.",
    deliverables: ["Campaign concept", "Clinic shoot", "Scripting", "Editing", "Page management"],
    poster: "/images/posters/dental.svg",
    posterAlt: "Concept poster for a dental awareness campaign with a light beam motif",
    video: "/videos/reel-dentist.mp4",
  },
  {
    id: "gynecology-ask-her-health",
    title: "Ask Her Health",
    specialty: "Gynecology",
    format: "Interview Format",
    orientation: "landscape",
    duration: "4:05",
    description:
      "Candid interview segments where real patient questions get thoughtful, judgment-free answers — building the trust that brings sensitive health topics out of silence.",
    deliverables: ["Interview format design", "Professional shoot", "Editing", "Publishing"],
    poster: "/images/photos/doctor-female.jpg",
    posterAlt:
      "Female doctor in a white coat — concept poster for a gynecology interview series",
    video: "/videos/reel-ward.mp4",
  },
  {
    id: "orthopedics-move-without-fear",
    title: "Move Without Fear",
    specialty: "Orthopedics",
    format: "Reel Series",
    orientation: "portrait",
    duration: "0:48",
    description:
      "Joint-health reels demonstrating safe movement, injury prevention, and recovery habits — practical sequences filmed in the clinic and explained step by step.",
    deliverables: ["Concept", "Clinic shoot", "Motion graphics", "Editing"],
    poster: "/images/photos/surgeons.jpg",
    posterAlt:
      "Surgical team operating under theater lights — concept poster for an orthopedics reel series",
  },
  {
    id: "ent-clear-signals",
    title: "Clear Signals",
    specialty: "ENT",
    format: "Shorts",
    orientation: "portrait",
    duration: "0:40",
    description:
      "Fast, focused shorts on hearing, sinus, and throat health — crisp visual explanations for conditions people often ignore until they can't.",
    deliverables: ["Concept", "Scripting", "Chamber shoot", "Editing"],
    poster: "/images/photos/doctor-confident.jpg",
    posterAlt:
      "Doctor with stethoscope and face mask — concept poster for an ENT shorts series",
  },
  {
    id: "general-medicine-everyday",
    title: "Everyday Medicine",
    specialty: "General Medicine",
    format: "Awareness Campaign",
    orientation: "landscape",
    duration: "1:12",
    description:
      "Everyday symptom guides that help people decide what can wait, what needs a doctor, and what needs one now — calm guidance that prevents both panic and neglect.",
    deliverables: ["Campaign concept", "Scripting", "Chamber shoot", "Editing", "Publishing"],
    poster: "/images/photos/medical-gloves.jpg",
    posterAlt:
      "Stethoscope with medication on a clean surface — concept poster for a general medicine campaign",
    video: "/videos/reel-record.mp4",
  },
  {
    id: "neurology-brain-fog",
    title: "Brain Fog, Explained",
    specialty: "Neurology",
    format: "Shorts",
    orientation: "portrait",
    duration: "0:44",
    description:
      "A shorts series unpacking brain fog, headaches, and sleep — when they're harmless, when they're not, and what to watch, using clear visual metaphors.",
    deliverables: ["Concept", "Scripting", "Studio shoot", "Editing"],
    poster: "/images/posters/neurology.svg",
    posterAlt: "Concept poster for a neurology shorts series with a neural ring motif",
  },
];

/** Unique specialty list, in first-appearance order — used for filters. */
export const portfolioSpecialties: string[] = [
  ...new Set(portfolioItems.map((item) => item.specialty)),
];
