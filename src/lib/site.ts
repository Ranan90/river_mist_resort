import type { NavItem } from "@/types";

/**
 * Central site configuration.
 *
 * Keep brand-level values here so metadata, navigation and future
 * structured data stay in sync as the site grows.
 */
export const siteConfig = {
  name: "RiverMist Resort",
  shortName: "RiverMist",
  description:
    "A tranquil riverside retreat surrounded by the natural beauty of Nilambur.",
  location: {
    locality: "Nilambur",
    region: "Kerala",
    country: "India",
    countryCode: "IN",
  },
  locale: "en_IN",
  /** Verified contact details. Keep them here so every channel stays in sync. */
  contact: {
    phoneDisplay: "+91 85905 23824",
    phoneHref: "tel:+918590523824",
    whatsappNumber: "918590523824",
    email: "sales.rivermist@gmail.com",
    instagramHandle: "@rivermist_resort",
    instagramUrl: "https://www.instagram.com/rivermist_resort/",
  },
  assets: {
    logo: "/images/rivermistlogo.png",
    heroVideo: "/videos/rivermist-hero.mp4.mp4",
    heroPoster: "/images/hero-poster.webp",
    heroPhotograph: "/images/hd/home page hd.jpg",
  },
} as const;

export const siteTitle = `${siteConfig.name} — ${siteConfig.location.locality}, ${siteConfig.location.region}`;

/**
 * Homepage navigation. Hash links target the sections built in this phase;
 * the remaining links point to routes that will be developed later.
 */
export const navigation: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Attractions", href: "/attractions" },
  { label: "Discover", href: "/discover-nilambur" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];
