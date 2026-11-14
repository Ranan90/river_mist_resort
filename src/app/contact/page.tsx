import type { Metadata } from "next";

import { ContactChannels } from "@/components/contact/ContactChannels";
import { ContactHero } from "@/components/contact/ContactHero";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with RiverMist Resort in Nilambur, Kerala — call, WhatsApp or email the resort, or send an enquiry about your stay.",
  keywords: [
    "RiverMist Resort contact",
    "RiverMist Resort Nilambur phone",
    "resort enquiry Nilambur",
    "WhatsApp RiverMist Resort",
    "contact RiverMist Kerala",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    title: "Contact | RiverMist Resort",
    description:
      "Call, WhatsApp or email RiverMist Resort in Nilambur, Kerala — or send an enquiry about your stay.",
    locale: "en_IN",
  },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <ContactHero />
        <ContactChannels />
        <EnquiryForm />
      </main>
    </>
  );
}
