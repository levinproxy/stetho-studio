import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

/* Display: TRT Groza (self-hosted family in /public/fonts).
   ⚠️ Demo cut — digits & most punctuation are missing glyphs; the
   --font-display stack falls back per-glyph to Noto Sans for those. */
const groza = localFont({
  src: [
    {
      path: "../../public/fonts/trt-groza-font-family/TRTGrozaDemo-Regular-BF695c9800eb7b2.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/trt-groza-font-family/TRTGrozaDemo-Medium-BF695c98014e02c.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/trt-groza-font-family/TRTGrozaDemo-SemiBold-BF695c9801412a8.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/trt-groza-font-family/TRTGrozaDemo-Bold-BF695c9801722d2.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-groza",
  display: "swap",
});

const body = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Stetho Studio — Doctor Personal Branding & Healthcare Video Production",
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "doctor personal branding Bangladesh",
    "doctor video production",
    "healthcare content creation",
    "social media management for doctors",
    "medical video production",
    "personal branding for doctors",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Stetho Studio — Doctor Personal Branding & Healthcare Video Production",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Stetho Studio — Doctor Personal Branding & Healthcare Video Production",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f8fd",
  width: "device-width",
  initialScale: 1,
};

/**
 * Local business / professional service structured data.
 * Contact fields come from the site config.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.contact.phoneHref.replace("tel:", ""),
  email: site.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.street,
    addressLocality: site.contact.city,
    addressCountry: "BD",
  },
  areaServed: { "@type": "Country", name: "Bangladesh" },
  sameAs: site.socials.map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${groza.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
