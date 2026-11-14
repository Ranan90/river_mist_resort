import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import { DestinationImage } from "@/components/attractions/DestinationImage";
import type { Attraction } from "@/types";

const cardSizes = "(min-width: 1024px) 45vw, (min-width: 768px) 46vw, 100vw";

/**
 * Editorial destination card: photograph (or labelled placeholder), a minimal
 * location and category label, the destination name and a short introduction.
 * The whole card is one link, with a slow image zoom on hover.
 */
export function AttractionCard({ attraction }: { attraction: Attraction }) {
  return (
    <article className="reveal-up group relative">
      <Link
        href={`/attractions/${attraction.slug}`}
        className="flex h-full flex-col focus-visible:outline-none"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-forest">
          <DestinationImage
            image={attraction.image}
            name={attraction.name}
            sizes={cardSizes}
            zoom
            decorative
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest-deep/55 via-transparent to-transparent"
          />

          <span className="absolute left-4 top-4 border border-ivory/25 bg-forest-deep/25 px-3 py-1.5 text-[8px] uppercase tracking-[0.28em] text-ivory/85 backdrop-blur-[2px]">
            {attraction.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col pt-6">
          <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.28em] text-olive">
            <MapPin
              aria-hidden="true"
              strokeWidth={1.4}
              className="h-3 w-3 shrink-0"
            />
            {attraction.location}
          </p>

          <h3 className="mt-3 font-display text-[1.9rem] font-light leading-[1.08] text-foreground sm:text-[2.1rem] lg:text-[2.35rem]">
            {attraction.name}
          </h3>

          <p className="mt-3 text-sm leading-[1.85] text-muted">
            {attraction.summary}
          </p>

          <span className="mt-6 inline-flex items-center gap-2.5 self-start border-b border-forest/25 pb-1.5 text-[9px] uppercase tracking-[0.3em] text-forest transition-colors duration-300 group-hover:border-gold">
            Discover More
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.4}
              className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:translate-x-1.5"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
