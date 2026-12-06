import Image from "next/image";

import { Breadcrumb } from "@/components/attractions/Breadcrumb";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { journalHeroImage } from "@/lib/journal";

/**
 * Journal opening.
 *
 * A split editorial hero rather than another full-bleed banner: the title holds
 * the left column while a quiet courtyard photograph carries the right. The
 * forest ground keeps the transparent site header legible.
 */
export function JournalHero() {
  return (
    <section
      aria-labelledby="journal-heading"
      className="relative isolate overflow-hidden bg-forest-deep pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-1/3 h-[28rem] w-[28rem] rounded-full bg-gold/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/30 to-transparent"
      />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6 xl:col-span-5">
          <Breadcrumb
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Journal" }]}
          />

          <div className="mt-9">
            <Eyebrow tone="dark">Stories from the river</Eyebrow>
          </div>

          <h1
            id="journal-heading"
            className="hero-rise mt-6 font-display text-[clamp(3.1rem,7.2vw,6.2rem)] font-light leading-[0.94] tracking-[-0.015em] text-ivory"
          >
            The RiverMist
            <br />
            <span className="italic text-ivory/80">Journal</span>
          </h1>

          <p className="mt-8 max-w-md text-sm leading-[1.95] text-ivory/65">
            A collection of stories about the resort, its table and garden, the
            special moments guests bring with them, and the slower life that
            happens around the river.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-gold/70" />
            <p className="text-[9px] uppercase tracking-[0.3em] text-ivory/45">
              Nilambur · Kerala
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-forest sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={journalHeroImage.src}
                alt={journalHeroImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={90}
                style={{
                  objectPosition: journalHeroImage.position ?? "50% 50%",
                }}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-forest-deep/45 via-transparent to-transparent"
              />
            </div>

            <figcaption className="mt-4 flex items-center justify-between gap-6 text-[9px] uppercase tracking-[0.24em] text-ivory/40">
              <span>A quiet corner of the garden</span>
              <span aria-hidden="true" className="h-px flex-1 bg-ivory/15" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
