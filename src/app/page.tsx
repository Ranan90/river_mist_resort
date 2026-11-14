import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/home/AboutSection";
import { AccommodationSection } from "@/components/home/AccommodationSection";
import { HeroSection } from "@/components/home/HeroSection";
import { NatureSection } from "@/components/home/NatureSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <AccommodationSection />
        <NatureSection />
      </main>
    </>
  );
}
