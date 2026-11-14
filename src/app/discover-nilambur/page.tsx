import type { Metadata } from "next";

import { ClosingSection } from "@/components/discover/ClosingSection";
import { DiscoverCredits } from "@/components/discover/DiscoverCredits";
import { DiscoverHero } from "@/components/discover/DiscoverHero";
import { ExperienceSection } from "@/components/discover/ExperienceSection";
import { FestivalSection } from "@/components/discover/FestivalSection";
import { HistorySection } from "@/components/discover/HistorySection";
import { SiteHeader } from "@/components/layout/SiteHeader";

export const metadata: Metadata = {
  title: "Nilambur – A Land of Heritage & Tradition",
  description:
    "Discover Nilambur, the Land of Teaks — its teak forests and Conolly's Plot, the Nilambur Kovilakam, and the Pattu Utsavam, a six-day festival in the Malayalam month of Dhanu.",
  keywords: [
    "Discover Nilambur",
    "Nilambur history",
    "Nilambur Pattu Utsavam",
    "Nilambur Kovilakam",
    "Vettakkorumakan Temple",
    "Conolly's Plot",
    "Land of Teaks",
    "Nilambur heritage",
    "Malappuram Kerala",
  ],
  alternates: {
    canonical: "/discover-nilambur",
  },
  openGraph: {
    type: "website",
    title: "Nilambur – A Land of Heritage & Tradition | RiverMist Resort",
    description:
      "A cultural and natural guide to Nilambur: its teak heritage, Conolly's Plot, the Nilambur Kovilakam and the Pattu Utsavam.",
    locale: "en_IN",
  },
};

export default function DiscoverNilamburPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <DiscoverHero />
        <HistorySection />
        <FestivalSection />
        <ExperienceSection />
        <ClosingSection />
        <DiscoverCredits />
      </main>
    </>
  );
}
