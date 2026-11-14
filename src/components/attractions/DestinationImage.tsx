import Image from "next/image";
import { Mountain } from "lucide-react";

import type { Attraction } from "@/types";

const CONTOURS = [
  "M-80 24C90 -46 250 118 430 58S740 -32 980 48",
  "M-80 82C110 18 260 174 450 114S760 32 980 112",
  "M-80 142C130 82 240 230 430 172S770 92 980 168",
  "M-80 204C150 148 220 288 410 232S780 154 980 226",
  "M-80 268C170 216 200 348 390 294S790 218 980 286",
  "M-80 334C190 286 180 410 370 358S800 284 980 348",
  "M-80 402C210 358 160 472 350 424S810 352 980 412",
  "M-80 472C230 432 140 536 330 492S820 422 980 478",
  "M-80 544C250 508 120 602 310 562S830 494 980 546",
  "M-80 618C270 586 100 670 290 634S840 568 980 616",
];

/**
 * Honest stand-in for a destination photograph that has not been supplied.
 *
 * It is deliberately graphic rather than photographic — a forest-toned panel
 * with contour lines and an explicit label — so it can never be mistaken for a
 * real image of the place.
 */
function PlaceholderArtwork({
  variant = "centered",
}: {
  variant?: "centered" | "corner";
}) {
  const centered = variant === "centered";

  return (
    <div className="absolute inset-0 isolate overflow-hidden bg-forest">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_18%,rgba(107,113,89,0.4),transparent_62%)]"
      />
      <svg
        viewBox="0 0 900 620"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full text-ivory/[0.09]"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          {CONTOURS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-forest-deep/75 via-transparent to-forest-deep/20"
      />

      <div
        className={
          centered
            ? "absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center"
            : "absolute bottom-6 right-5 flex items-center gap-3 sm:bottom-8 sm:right-8"
        }
      >
        <span
          className={`flex items-center justify-center rounded-full border border-ivory/20 ${
            centered ? "h-14 w-14 sm:h-16 sm:w-16" : "h-9 w-9"
          }`}
        >
          <Mountain
            aria-hidden="true"
            strokeWidth={1}
            className={
              centered
                ? "h-5 w-5 text-ivory/45 sm:h-6 sm:w-6"
                : "h-4 w-4 text-ivory/45"
            }
          />
        </span>
        <p className="text-[9px] uppercase tracking-[0.32em] text-ivory/50">
          Photograph to be supplied
        </p>
      </div>
    </div>
  );
}

type DestinationImageProps = {
  image: Attraction["image"];
  name: string;
  sizes: string;
  priority?: boolean;
  /** Apply the slow hover zoom used on listing cards. */
  zoom?: boolean;
  /**
   * When the surrounding markup already names the destination (for example a
   * card that links to it), the placeholder is hidden from assistive tech to
   * avoid repeating the name inside the link.
   */
  decorative?: boolean;
  /**
   * `centered` suits card artwork; `corner` keeps the label clear of the hero
   * title on detail pages.
   */
  placeholder?: "centered" | "corner";
};

export function DestinationImage({
  image,
  name,
  sizes,
  priority = false,
  zoom = false,
  decorative = false,
  placeholder = "centered",
}: DestinationImageProps) {
  if (!image) {
    if (decorative) {
      return (
        <div aria-hidden="true" className="absolute inset-0">
          <PlaceholderArtwork variant={placeholder} />
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={`Placeholder for a photograph of ${name} — photograph to be supplied`}
        className="absolute inset-0"
      >
        <PlaceholderArtwork variant={placeholder} />
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      quality={90}
      priority={priority}
      className={`object-cover object-center${
        zoom
          ? " transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          : ""
      }`}
    />
  );
}
