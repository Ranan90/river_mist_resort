import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { discoverImages, experienceNotes } from "@/lib/discover";

/**
 * A short invitation to the landscape, with the single route into the existing
 * Attractions section. The destination cards themselves stay on `/attractions`.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 bg-ivory py-24 lg:py-36"
    >
      <div className="container-page">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Experience Nilambur</Eyebrow>

            <h2
              id="experience-heading"
              className="mt-6 max-w-xl font-display text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-[1.02] text-foreground"
            >
              Discover the Beauty <span className="italic">Around You</span>
            </h2>

            <p className="mt-7 max-w-md text-[15px] leading-[1.95] text-foreground/80">
              Beyond the plantation gates, Nilambur opens into river country and
              rainforest. Teak gives the landscape its character; the Chaliyar
              gives it a rhythm; and the hills beyond hold trails, viewpoints
              and quiet stretches of forest.
            </p>

            <p className="mt-5 max-w-md text-sm leading-[1.9] text-muted">
              Closer to the resort, the pleasure is simpler: old timber towns,
              village roads and the green edge of the forest at the end of the
              day.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-border pt-6 sm:grid-cols-2">
              {experienceNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-center gap-3 text-[9px] uppercase tracking-[0.24em] text-olive"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-gold"
                  />
                  {note}
                </li>
              ))}
            </ul>

            <Link
              href="/attractions"
              prefetch={false}
              className="group mt-9 inline-flex items-center gap-3 border-b border-forest/30 pb-2 text-[9px] uppercase tracking-[0.3em] text-forest transition-colors duration-300 hover:border-gold focus-visible:border-gold"
            >
              Explore Attractions
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.4}
                className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
              />
            </Link>
          </div>

          <figure className="md:col-span-1 lg:col-span-7">
            <div className="reveal-image relative aspect-[16/11] overflow-hidden bg-beige">
              <Image
                src={discoverImages.experience.src}
                alt={discoverImages.experience.alt}
                fill
                sizes="(min-width: 1024px) 55vw, (min-width: 768px) 47vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[9px] uppercase tracking-[0.22em] text-muted/70">
              <span className="text-foreground/70">Nedumkayam</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span>Rainforest near Nilambur</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
