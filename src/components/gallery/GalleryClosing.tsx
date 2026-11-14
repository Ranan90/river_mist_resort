import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { galleryClosingImage } from "@/lib/gallery";

/**
 * Closing statement. The photograph of shaded veranda chairs closes the page
 * on a note of stillness; there is deliberately no form or booking module.
 */
export function GalleryClosing() {
  return (
    <section
      aria-labelledby="gallery-closing-heading"
      className="relative isolate flex min-h-[60svh] items-center overflow-hidden bg-forest-deep py-24 sm:min-h-[58svh] lg:min-h-[64svh]"
    >
      <Image
        src={galleryClosingImage.src}
        alt={galleryClosingImage.alt}
        fill
        sizes="100vw"
        quality={90}
        className="object-cover object-[50%_62%]"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-forest-deep/32" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-forest-deep/55 via-forest-deep/5 to-forest-deep/75"
      />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="container-page relative z-10 text-center">
        <div className="flex justify-center">
          <Eyebrow tone="dark">Beyond the frame</Eyebrow>
        </div>

        <h2
          id="gallery-closing-heading"
          className="mx-auto mt-7 max-w-4xl font-display text-[clamp(2.35rem,5.4vw,4.6rem)] font-light leading-[1.06] tracking-[-0.01em] text-ivory drop-shadow-[0_2px_24px_rgba(11,23,18,0.35)]"
        >
          Experience the beauty{" "}
          <span className="italic">beyond the frame.</span>
        </h2>

        <p className="mt-8 text-[9px] uppercase tracking-[0.32em] text-ivory/50">
          RiverMist Resort · Nilambur, Kerala
        </p>
      </div>
    </section>
  );
}
