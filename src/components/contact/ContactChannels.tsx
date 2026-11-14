import type { ReactNode } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/lib/site";

const { contact } = siteConfig;

const whatsappHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  "Hello RiverMist Resort, I would like to make an enquiry.",
)}`;

/** Lucide no longer ships brand marks, so the Instagram glyph is drawn here. */
function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

type Channel = {
  label: string;
  value: string;
  description: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
};

const channels: Channel[] = [
  {
    label: "Telephone",
    value: contact.phoneDisplay,
    description: "Speak with the resort directly",
    href: contact.phoneHref,
    icon: <Phone aria-hidden="true" strokeWidth={1.25} className="h-4 w-4" />,
  },
  {
    label: "WhatsApp",
    value: contact.phoneDisplay,
    description: "Message us and we will reply there",
    href: whatsappHref,
    icon: <MessageCircle aria-hidden="true" strokeWidth={1.25} className="h-4 w-4" />,
    external: true,
  },
  {
    label: "Email",
    value: contact.email,
    description: "For detailed enquiries and stay plans",
    href: `mailto:${contact.email}`,
    icon: <Mail aria-hidden="true" strokeWidth={1.25} className="h-4 w-4" />,
  },
  {
    label: "Instagram",
    value: contact.instagramHandle,
    description: "The river, the rooms and the seasons",
    href: contact.instagramUrl,
    icon: <InstagramIcon />,
    external: true,
  },
];

/**
 * Contact details as an editorial list rather than a row of dashboard cards:
 * a quiet label, the detail itself in display type, and a single hairline
 * between each channel.
 */
export function ContactChannels() {
  return (
    <section
      aria-labelledby="contact-details-heading"
      className="bg-ivory py-20 lg:py-28"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>Direct lines</Eyebrow>

          <h2
            id="contact-details-heading"
            className="mt-5 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-light leading-[1.05] text-foreground"
          >
            A quiet word,
            <br />
            <span className="italic">before you arrive.</span>
          </h2>

          <p className="mt-6 max-w-sm text-sm leading-[1.9] text-muted">
            Write, call or message us — whether you are choosing dates,
            arranging a longer stay, or simply curious about the river in a
            particular season.
          </p>

          <p className="mt-8 inline-flex items-center gap-2 border-t border-border pt-5 text-[10px] uppercase tracking-[0.24em] text-olive">
            Nilambur · Malappuram · Kerala
          </p>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-border">
            {channels.map(({ label, value, description, href, icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border py-6 transition-colors duration-300 hover:border-gold/60 focus-visible:border-gold/60 sm:gap-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-olive transition-colors duration-300 group-hover:border-gold/70 group-hover:text-forest">
                    {icon}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[9px] uppercase tracking-[0.28em] text-olive/80">
                      {label}
                    </span>
                    <span className="mt-1 block font-display text-xl font-light leading-snug text-foreground transition-colors duration-300 group-hover:text-forest [overflow-wrap:anywhere] sm:text-2xl">
                      {value}
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed text-muted/75">
                      {description}
                    </span>
                  </span>

                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.2}
                    className="h-4 w-4 shrink-0 text-muted/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-muted/60">
            Replies from the resort, in Nilambur
          </p>
        </div>
      </div>
    </section>
  );
}
