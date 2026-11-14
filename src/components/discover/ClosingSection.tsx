import Image from "next/image";

import { PhotoCredit } from "@/components/attractions/PhotoCredit";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { discoverImages } from "@/lib/discover";

/**
 * Full-bleed closing statement. The page ends on the plantation itself, with no
 * booking prompt — the editorial register is left intact.
 */
export function ClosingSection() {
  const { closing } = discoverImages;

  return (
    <section
      aria-labelledby="discover-closing-heading"
      className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-forest-deep py-24 sm:min-h-[80svh] lg:py-32"
    >
      <Image
        src={closing.src}
        alt={closing.alt}
        fill
        sizes="100vw"
        quality={85}
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-forest-deep/90 via-forest-deep/35 to-forest-deep/70"
      />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="container-page relative z-10">
        <div className="max-w-5xl">
          <Eyebrow tone="dark">Nilambur · Kerala</Eyebrow>

          <h2
            id="discover-closing-heading"
            className="mt-7 font-display text-[clamp(2.5rem,6vw,5.25rem)] font-light leading-[0.98] tracking-[-0.01em] text-ivory drop-shadow-[0_2px_24px_rgba(11,23,18,0.45)]"
          >
            More Than a Destination.
            <br />
            <span className="italic">A Story Worth Discovering.</span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-[1.95] text-ivory/65 sm:text-[15px]">
            Nilambur is not simply a stop on the way. It is a place to linger —
            among teak and river light, old stories and living tradition.
          </p>
        </div>
      </div>

      {closing.credit ? (
        <p className="absolute bottom-3 right-4 z-10 sm:bottom-4 sm:right-6">
          <PhotoCredit credit={closing.credit} tone="dark" />
        </p>
      ) : null}
    </section>
  );
}
