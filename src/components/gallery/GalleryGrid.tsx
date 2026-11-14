"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Expand } from "lucide-react";

import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import type { GalleryImage } from "@/lib/gallery";

type GalleryGridProps = {
  images: GalleryImage[];
};

/**
 * Responsive masonry gallery.
 *
 * CSS columns preserve each photograph's native proportions instead of forcing
 * a uniform crop. Arrangement is one column on phones, two on tablets and three
 * on wide screens. Clicking any frame opens the shared lightbox.
 */
export function GalleryGrid({ images }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const navigate = useCallback((index: number) => setActiveIndex(index), []);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:gap-6 xl:columns-3">
        {images.map((image, index) => {
          const position = String(index + 1).padStart(2, "0");

          return (
            <figure
              key={image.src}
              className="mb-5 break-inside-avoid lg:mb-6"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open photograph ${index + 1} of ${images.length}: ${image.title}`}
                className="group relative block w-full cursor-zoom-in overflow-hidden bg-beige text-left focus-visible:outline-offset-4"
              >
                <span
                  className="relative block w-full"
                  style={{ aspectRatio: `${image.width} / ${image.height}` }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1280px) 31vw, (min-width: 640px) 46vw, 92vw"
                    style={{ objectPosition: image.position ?? "50% 50%" }}
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
                  />
                </span>

                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-forest-deep/80 via-forest-deep/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />

                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-8 w-8 translate-y-1 items-center justify-center border border-ivory/25 bg-forest-deep/25 text-ivory/80 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" strokeWidth={1.25} />
                </span>

                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-4 flex translate-y-2 items-end justify-between gap-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  <span>
                    <span className="block text-[8px] uppercase tracking-[0.3em] text-gold">
                      {position}
                    </span>
                    <span className="mt-1 block font-display text-lg leading-tight text-ivory">
                      {image.title}
                    </span>
                  </span>
                </span>
              </button>

              <figcaption className="sr-only">
                {image.title} — {image.alt}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {activeIndex !== null ? (
        <GalleryLightbox
          images={images}
          index={activeIndex}
          onClose={close}
          onNavigate={navigate}
        />
      ) : null}
    </>
  );
}
