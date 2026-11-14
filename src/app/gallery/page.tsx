import type { Metadata } from "next";

import { GalleryClosing } from "@/components/gallery/GalleryClosing";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryIntro } from "@/components/gallery/GalleryIntro";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { galleryImages } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the gallery of RiverMist Resort, Nilambur, and discover its peaceful riverside surroundings and accommodation.",
  keywords: [
    "RiverMist Resort gallery",
    "RiverMist Resort photos",
    "Nilambur resort photographs",
    "Kerala riverside resort gallery",
    "Nilambur accommodation photos",
  ],
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    type: "website",
    title: "Gallery | RiverMist Resort",
    description:
      "Explore the gallery of RiverMist Resort, Nilambur, and discover its peaceful riverside surroundings and accommodation.",
    locale: "en_IN",
  },
};

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <GalleryHero />
        <GalleryIntro />

        <section
          aria-labelledby="gallery-collection-heading"
          className="bg-ivory-soft py-20 sm:py-24 lg:py-28"
        >
          <div className="container-page">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-forest/10 pb-6 lg:mb-12">
              <div>
                <Eyebrow>The Collection</Eyebrow>
                <h2
                  id="gallery-collection-heading"
                  className="mt-4 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-light leading-[1.05] tracking-[-0.01em] text-forest"
                >
                  Photographs from
                  <span className="italic"> RiverMist</span>
                </h2>
              </div>

              <p className="text-[9px] uppercase leading-[1.9] tracking-[0.28em] text-olive">
                {galleryImages.length} photographs
                <br />
                Select a frame to enlarge
              </p>
            </div>

            <GalleryGrid images={galleryImages} />
          </div>
        </section>

        <GalleryClosing />
      </main>
    </>
  );
}
