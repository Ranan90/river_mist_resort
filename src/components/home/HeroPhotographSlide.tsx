import Image from "next/image";
import { ArrowLeft } from "lucide-react";

import { siteConfig } from "@/lib/site";

type HeroPhotographSlideProps = {
  /** The slide currently occupying the viewport. */
  active: boolean;
  onShowFilm: () => void;
};

/**
 * Second hero slide: the client photograph with the brand line.
 *
 * It is parked directly to the right of the film inside the horizontal track
 * and is available from the first paint — it does not wait for the film.
 */
export function HeroPhotographSlide({
  active,
  onShowFilm,
}: HeroPhotographSlideProps) {
  return (
    <div
      inert={!active}
      aria-hidden={!active}
      className="relative h-full w-full shrink-0 overflow-hidden bg-forest-deep"
    >
      <Image
        src={siteConfig.assets.heroPhotograph}
        alt="A quiet river flowing beneath an old rail bridge, framed by dense green trees near Nilambur"
        fill
        loading="eager"
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-forest-deep/95 via-forest-deep/55 to-forest-deep/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[42%] bg-linear-to-b from-forest-deep/80 via-forest-deep/25 to-transparent"
      />

      <div className="container-page relative z-10 flex h-full flex-col justify-end pb-28 pt-36 sm:pb-24">
        <div className="max-w-3xl">
          <blockquote>
            <p className="font-display text-[clamp(1.85rem,4.6vw,3.9rem)] font-light leading-[1.08] tracking-[-0.01em] text-ivory">
              “Where the river whispers, and nature welcomes you.”
            </p>
          </blockquote>

          <p className="eyebrow mt-9 text-gold sm:mt-10">
            <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
            RiverMist Resort
          </p>

          <p className="mt-4 text-[10px] uppercase leading-relaxed tracking-[0.26em] text-ivory/70 sm:text-[11px]">
            Executive Stay at Nilambur – The Land of Teaks.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onShowFilm}
        className="group absolute bottom-6 right-5 z-20 inline-flex items-center gap-2.5 text-ivory/65 transition-colors duration-300 hover:text-ivory sm:bottom-8 sm:right-8"
      >
        <ArrowLeft
          aria-hidden="true"
          strokeWidth={1.4}
          className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-1"
        />
        <span className="text-[9px] uppercase tracking-[0.3em]">
          Watch the film
        </span>
      </button>

    </div>
  );
}
