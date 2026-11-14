import Image from "next/image";

import { PhotoCredit } from "@/components/attractions/PhotoCredit";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { AttractionImageCredit } from "@/types";

type PageBannerProps = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  priority?: boolean;
  credit?: AttractionImageCredit;
};

/**
 * Immersive page banner used at the top of interior pages.
 *
 * The photograph is cropped to a cinematic band on wide screens, and the
 * layered overlay keeps the title legible over the busy forest canopy.
 */
export function PageBanner({
  image,
  alt,
  eyebrow,
  title,
  priority = false,
  credit,
}: PageBannerProps) {
  return (
    <section
      aria-labelledby="page-banner-title"
      className="relative isolate flex h-[54svh] min-h-[340px] max-h-[480px] w-full items-center justify-center overflow-hidden bg-forest-deep sm:h-[380px] lg:h-[430px]"
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        quality={90}
        className="object-cover object-[50%_52%]"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-forest-deep/38" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-forest-deep/60 via-transparent to-forest-deep/55"
      />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="container-page relative z-10 flex flex-col items-center pt-16 text-center sm:pt-10">
        <Eyebrow
          tone="dark"
          className="drop-shadow-[0_1px_12px_rgba(11,23,18,0.9)]"
        >
          {eyebrow}
        </Eyebrow>

        <h1
          id="page-banner-title"
          className="hero-rise mt-5 font-display text-[clamp(2.75rem,7vw,5.5rem)] font-light leading-[0.95] tracking-[-0.01em] text-ivory drop-shadow-[0_2px_24px_rgba(11,23,18,0.45)]"
        >
          {title}
        </h1>
      </div>

      {credit ? (
        <p className="absolute bottom-3 right-4 z-10 sm:bottom-4 sm:right-6">
          <PhotoCredit credit={credit} tone="dark" />
        </p>
      ) : null}
    </section>
  );
}
