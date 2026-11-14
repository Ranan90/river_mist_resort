import Image from "next/image";

import { Breadcrumb } from "@/components/attractions/Breadcrumb";
import { PhotoCredit } from "@/components/attractions/PhotoCredit";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { discoverImages } from "@/lib/discover";

/**
 * Cinematic opening for the Discover Nilambur guide: the licensed teak-forest
 * photograph fills the viewport while the title sits low in the frame, with the
 * layered scrims keeping it legible over the canopy.
 */
export function DiscoverHero() {
  const { hero } = discoverImages;

  return (
    <section
      aria-labelledby="discover-hero-title"
      className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-forest-deep pb-16 pt-32 sm:min-h-[90svh] sm:pb-20 lg:min-h-[92svh] lg:pb-24"
    >
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-[50%_55%]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-forest-deep/95 via-forest-deep/35 to-forest-deep/55"
      />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="container-page relative z-10">
        <Breadcrumb
          tone="dark"
          items={[{ label: "Home", href: "/" }, { label: "Discover Nilambur" }]}
        />

        <div className="mt-10 max-w-4xl sm:mt-14">
          <Eyebrow tone="dark">Nilambur · Kerala</Eyebrow>

          <h1
            id="discover-hero-title"
            className="hero-rise mt-5 font-display text-[clamp(3.1rem,8.4vw,7rem)] font-light leading-[0.92] tracking-[-0.015em] text-ivory drop-shadow-[0_2px_24px_rgba(11,23,18,0.45)]"
          >
            Discover <span className="italic">Nilambur</span>
          </h1>

          <div
            className="hero-rise mt-6 flex items-center gap-4 sm:mt-7 sm:gap-6"
            style={{ animationDelay: "160ms" }}
          >
            <span aria-hidden="true" className="h-px w-10 bg-gold/70 sm:w-16" />
            <p className="font-display text-[clamp(1.15rem,2.2vw,1.65rem)] font-light italic tracking-wide text-ivory/80">
              The Land of Teaks
            </p>
          </div>

          <p
            className="hero-rise mt-8 max-w-md text-[13px] leading-[1.9] text-ivory/60 sm:text-sm"
            style={{ animationDelay: "240ms" }}
          >
            A guide to the forests, river country and living traditions of
            Nilambur.
          </p>
        </div>
      </div>

      {hero.credit ? (
        <p className="absolute bottom-3 right-4 z-10 sm:bottom-4 sm:right-6">
          <PhotoCredit credit={hero.credit} tone="dark" />
        </p>
      ) : null}
    </section>
  );
}
