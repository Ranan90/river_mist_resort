import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";

const natureNotes = [
  "Kuthirapuzha River",
  "Lush greenery",
  "Teak-rich Nilambur",
  "A peaceful, nature-focused atmosphere",
];

export function NatureSection() {
  return (
    <section
      id="nature"
      aria-labelledby="nature-heading"
      className="bg-ivory py-24 lg:py-36"
    >
      <div className="container-page">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="reveal-image relative aspect-[16/11] overflow-hidden bg-beige md:aspect-square lg:aspect-[16/11]">
              <Image
                src="/images/nature-garden.webp"
                alt="Bamboo and tropical planting in the garden at RiverMist Resort"
                fill
                sizes="(min-width: 1024px) 58vw, (min-width: 768px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <Eyebrow>Nature &amp; Surroundings</Eyebrow>

            <h2
              id="nature-heading"
              className="mt-6 font-display text-[clamp(2.5rem,4.2vw,4rem)] font-light leading-[1.02] tracking-[-0.01em] text-forest"
            >
              The river sets
              <br />
              <span className="italic">the pace.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-[1.9] text-forest/70">
              Between the Kuthirapuzha and the teak-rich canopy of Nilambur,
              the days at RiverMist stay quiet, green and unhurried.
            </p>

            <ul className="mt-8">
              {natureNotes.map((note) => (
                <li
                  key={note}
                  className="border-t border-forest/10 py-3 font-display text-lg text-forest/80 last:border-b"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-4 lg:pb-6">
            <p className="text-[9px] uppercase tracking-[0.3em] text-olive">
              The constant
            </p>
            <p className="mt-4 max-w-xs font-display text-2xl leading-snug text-forest/60">
              Through the palms, past the teak, beyond the quiet.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="reveal-image relative aspect-[16/9] overflow-hidden bg-beige">
              <Image
                src="/images/nature-river.webp"
                alt="Aerial view of the Kuthirapuzha River and the surrounding tree canopy"
                fill
                sizes="(min-width: 1024px) 58vw, (min-width: 768px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4 border-t border-forest/10 pt-8 font-display text-2xl italic text-forest/35 sm:text-3xl">
          <span>River</span>
          <span>Teak</span>
          <span>Stillness</span>
        </div>
      </div>
    </section>
  );
}
