import Image from "next/image";

import { Breadcrumb } from "@/components/attractions/Breadcrumb";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { galleryHeroImage } from "@/lib/gallery";

/**
 * Gallery banner.
 *
 * A still garden pool carries the title, with a deep forest scrim so the ivory
 * type stays legible across the bright foliage. The photograph is preloaded
 * because it is the page's largest contentful paint.
 */
export function GalleryHero() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative isolate flex min-h-[86svh] items-end overflow-hidden bg-forest-deep pb-14 pt-36 sm:min-h-[82svh] sm:pb-16 lg:min-h-[88svh] lg:pb-20"
    >
      <Image
        src={galleryHeroImage.src}
        alt={galleryHeroImage.alt}
        fill
        preload
        sizes="100vw"
        quality={90}
        className="object-cover object-[50%_58%]"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-forest-deep/42" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-forest-deep/95 via-forest-deep/25 to-forest-deep/55"
      />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="container-page relative z-10">
        <Breadcrumb
          tone="dark"
          items={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <Eyebrow tone="dark">Nilambur · Kerala</Eyebrow>

            <h1
              id="gallery-heading"
              className="hero-rise mt-5 font-display text-[clamp(3.4rem,9vw,7.5rem)] font-light leading-[0.92] tracking-[-0.015em] text-ivory drop-shadow-[0_2px_24px_rgba(11,23,18,0.4)]"
            >
              The <span className="italic">Gallery</span>
            </h1>

            <p
              className="hero-rise mt-6 max-w-md text-[15px] leading-[1.9] text-ivory/75 sm:text-base"
              style={{ animationDelay: "160ms" }}
            >
              A glimpse into the tranquillity of RiverMist.
            </p>
          </div>

          <div className="lg:col-span-3 lg:col-start-10 lg:pb-1">
            <div className="flex items-end justify-between gap-6 border-t border-ivory/20 pt-4 lg:block">
              <p className="text-[9px] uppercase leading-[1.9] tracking-[0.28em] text-ivory/55">
                27 photographs
                <br />
                RiverMist Resort
              </p>
              <p className="font-display text-xl italic text-ivory/60 lg:mt-5">
                The riverside, quietly observed.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-3 lg:flex"
      >
        <span className="rotate-180 text-[8px] uppercase tracking-[0.35em] text-ivory/45 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="scroll-rail" />
      </div>
    </section>
  );
}
