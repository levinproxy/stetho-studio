/**
 * Hero reel deck — the reels played inside the Facebook-style phone mock
 * in the hero composition. All four are female-doctor clips whose
 * subjects survive the tall vertical crop (objectPosition keeps each
 * face centered).
 * ⚠️ PLACEHOLDER footage (Mixkit stock, see public/images/photos/CREDITS.md)
 * — replace with real client reels.
 */
export type Reel = {
  id: string;
  video: string;
  poster: string;
  label: string;
  meta: string;
  /** Crop window for the tall phone screen (landscape sources). */
  objectPosition: string;
};

export const heroReels: Reel[] = [
  {
    id: "dentist-brand",
    video: "/videos/reel-dentist.mp4",
    poster: "/videos/reel-dentist-poster.jpg",
    label: "Dentistry",
    meta: "Personal Brand Film",
    objectPosition: "63% 22%",
  },
  {
    id: "telehealth",
    video: "/videos/doctor-video-call.mp4",
    poster: "/videos/doctor-video-call-poster.jpg",
    label: "Telehealth",
    meta: "Awareness Short",
    objectPosition: "50% 30%",
  },
  {
    id: "family-medicine",
    video: "/videos/phone-female-mask.mp4",
    poster: "/videos/phone-female-mask-poster.jpg",
    label: "Family Medicine",
    meta: "Health Reel",
    objectPosition: "50% 32%",
  },
  {
    id: "neurology-eyes",
    video: "/videos/phone-female-eyes.mp4",
    poster: "/videos/phone-female-eyes-poster.jpg",
    label: "Neurology",
    meta: "Concept Shorts",
    objectPosition: "50% 45%",
  },
];
