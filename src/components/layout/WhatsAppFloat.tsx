import { SocialIcon } from "@/components/ui/SocialIcon";
import { waLink } from "@/config/site";

/**
 * Persistent WhatsApp inquiry button — compact circle that expands to
 * reveal its label on hover (pointer devices). A soft pulse ring
 * echoes the site's broadcast-ripple motion language; it collapses to
 * a static icon under reduced motion (global CSS net).
 */
export function WhatsAppFloat() {
  return (
    <a
      href={waLink(
        "Hello Stetho Studio! I'm a doctor interested in building my digital presence. Let's talk.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Stetho Studio on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex h-14 items-center rounded-full bg-whatsapp pl-[14px] pr-[15px] text-white shadow-2xl shadow-ink-950/40 ring-1 ring-white/25 transition-all duration-300 ease-out hover:pr-5 hover:shadow-black/50 active:scale-[0.97]"
    >
      {/* icon with soft attention pulse */}
      <span className="relative flex size-6 items-center justify-center" aria-hidden="true">
        <span className="absolute inline-flex size-6 animate-ping rounded-full bg-white/40 [animation-duration:2.4s]" />
        <SocialIcon brand="WhatsApp" className="relative size-6" />
      </span>

      {/* label expands on hover */}
      <span className="max-w-0 overflow-hidden pl-0 text-sm font-semibold whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:max-w-36 group-hover:pl-2.5 group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
