/**
 * Central site configuration — everything editable lives here.
 * Components never hardcode contact details, nav items, or brand copy.
 */

export const site = {
  name: "Stetho Studio",
  tagline: "Care. Create. Connect.",
  description:
    "Stetho Studio is a creative media and personal branding agency for doctors and healthcare professionals — professional video production, healthcare awareness content, and strategic social media management.",

  /**
   * Canonical site origin — used for canonical URLs, sitemap, robots,
   * JSON-LD and Open Graph metadata.
   */
  url: "https://www.stethostudio.com",

  contact: {
    phoneDisplay: "+880 1993 534484",
    phoneHref: "tel:+8801993534484",
    /**
     * WhatsApp number in international format, digits only (no "+").
     * Assumed identical to the phone line — confirm and change here if
     * the WhatsApp channel is a different number.
     */
    whatsapp: "8801993534484",
    email: "info@stethostudio.com",
    /** Structured address fields power the JSON-LD local-business data. */
    street: "House #08, Road #03, Block #C, Section #12, Mirpur",
    city: "Dhaka",
    country: "Bangladesh",
    location: "House #08, Road #03, Block #C, Section #12, Mirpur, Dhaka, Bangladesh",
    /** Still assumed — adjust to real availability. */
    hours: "Saturday–Thursday, 10:00–19:00",
  },

  /**
   * ⚠️ PLACEHOLDERS — replace with real profile URLs before launch.
   */
  socials: [
    { label: "Facebook", href: "https://facebook.com/stethostudio" },
    { label: "Instagram", href: "https://instagram.com/stethostudio" },
    { label: "YouTube", href: "https://youtube.com/@stethostudio" },
    { label: "LinkedIn", href: "https://linkedin.com/company/stethostudio" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],

  /** Medical specialties offered in the contact form dropdown. */
  specialties: [
    "General Medicine",
    "Cardiology",
    "Dermatology",
    "Gynecology",
    "Pediatrics",
    "Dentistry",
    "Orthopedics",
    "ENT",
    "Neurology",
    "Gastroenterology",
    "Nephrology",
    "Oncology",
    "Endocrinology",
    "Other",
  ],
} as const;

export type NavItem = (typeof site.nav)[number];

/** Build a WhatsApp deep link with a pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Pre-filled WhatsApp message for a given service interest. */
export function waServiceMessage(serviceName: string): string {
  return `Hello Stetho Studio! I'm a doctor interested in your ${serviceName} service. I'd like to discuss how we can work together.`;
}
