import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

import { Breadcrumb } from "@/components/attractions/Breadcrumb";
import { DestinationImage } from "@/components/attractions/DestinationImage";
import { DirectionsPanel } from "@/components/attractions/DirectionsPanel";
import { InfoList } from "@/components/attractions/InfoList";
import { PhotoCredit } from "@/components/attractions/PhotoCredit";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Attraction } from "@/types";

/**
 * Shared editorial layout for every destination page.
 *
 * The route files supply only the destination data, so adding or reordering
 * destinations never means rebuilding the layout.
 */
export function AttractionDetail({ attraction }: { attraction: Attraction }) {
  const hasImage = Boolean(attraction.image);
  const hasVisitorInfo = attraction.info.length > 0;

  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <article>
          <header className="relative isolate flex min-h-[76svh] items-end overflow-hidden bg-forest-deep pb-14 pt-36 sm:min-h-[70svh] sm:pb-16 lg:min-h-[72svh] lg:pb-20">
            <div className="absolute inset-0">
              <DestinationImage
                image={attraction.image}
                name={attraction.name}
                sizes="100vw"
                priority
                placeholder="corner"
              />

              {hasImage ? (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-forest-deep/60"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-forest-deep/95 via-forest-deep/30 to-forest-deep/55"
                  />
                  <div
                    aria-hidden="true"
                    className="hero-vignette absolute inset-0"
                  />
                </>
              ) : null}
            </div>

            <div className="container-page relative z-10">
              <Breadcrumb
                tone="dark"
                items={[
                  { label: "Home", href: "/" },
                  { label: "Attractions", href: "/attractions" },
                  { label: attraction.name },
                ]}
              />

              <div className="mt-8 max-w-4xl">
                <Eyebrow tone="dark">{attraction.category}</Eyebrow>

                <h1 className="hero-rise mt-5 font-display text-[clamp(2.75rem,7vw,6rem)] font-light leading-[0.94] tracking-[-0.01em] text-ivory">
                  {attraction.name}
                </h1>

                <p className="mt-5 max-w-2xl text-sm leading-[1.8] text-ivory/75">
                  {attraction.tagline}
                </p>

                <p className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-ivory/65">
                  <MapPin
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className="h-3.5 w-3.5"
                  />
                  {attraction.location}
                </p>
              </div>
            </div>

            {attraction.image?.credit ? (
              <p className="absolute bottom-3 right-4 z-10 sm:bottom-4 sm:right-6">
                <PhotoCredit credit={attraction.image.credit} tone="dark" />
              </p>
            ) : null}
          </header>

          <section
            aria-labelledby="overview-heading"
            className="bg-ivory py-20 lg:py-28"
          >
            <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="reveal-up lg:col-span-7">
                <Eyebrow>The destination</Eyebrow>

                <h2
                  id="overview-heading"
                  className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-light leading-[1.08] text-foreground"
                >
                  Overview
                </h2>

                <div className="mt-6 space-y-5">
                  {attraction.overview.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-2xl text-[15px] leading-[1.95] text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {hasVisitorInfo ? (
                <aside
                  className="lg:col-span-5"
                  aria-labelledby="visit-info-heading"
                >
                  <div className="border border-border bg-ivory-soft p-7 sm:p-8">
                    <h2 id="visit-info-heading" className="eyebrow text-olive">
                      <span
                        aria-hidden="true"
                        className="h-px w-8 bg-current opacity-60"
                      />
                      Visitor information
                    </h2>

                    <InfoList fields={attraction.info} />

                    <p className="mt-5 text-xs leading-relaxed text-muted/75">
                      Details shown as “Information to be confirmed” will be
                      updated once they are verified with the client.
                    </p>
                  </div>
                </aside>
              ) : (
                <aside
                  className="lg:col-span-5"
                  aria-labelledby="best-time-heading"
                >
                  <div className="relative overflow-hidden border border-border bg-ivory-soft p-7 sm:p-8 lg:p-10">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-gold/80 via-gold/25 to-transparent"
                    />

                    <h2 id="best-time-heading" className="eyebrow text-olive">
                      <span
                        aria-hidden="true"
                        className="h-px w-8 bg-current opacity-60"
                      />
                      Best time to visit
                    </h2>

                    <p className="mt-6 font-display text-[clamp(1.5rem,2.3vw,1.95rem)] font-light leading-[1.32] text-foreground">
                      {attraction.bestTime}
                    </p>

                    <p className="mt-7 border-t border-border pt-5 text-xs leading-relaxed text-muted/75">
                      An open natural destination — there are no fixed visiting
                      hours and no entry fee.
                    </p>
                  </div>
                </aside>
              )}
            </div>
          </section>

          <section
            aria-labelledby="highlights-heading"
            className="bg-forest py-20 lg:py-28"
          >
            <div className="container-page">
              <div className="reveal-up">
                <Eyebrow tone="dark">What to see</Eyebrow>

                <h2
                  id="highlights-heading"
                  className="mt-5 max-w-2xl font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-light leading-[1.08] text-ivory"
                >
                  Highlights
                </h2>
              </div>

              <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
                {attraction.highlights.map((highlight, index) => (
                  <li
                    key={highlight.title}
                    className="border-t border-ivory/15 pt-6"
                  >
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-4 font-display text-2xl font-light leading-tight text-ivory">
                      {highlight.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.9] text-ivory/65">
                      {highlight.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            aria-labelledby="visiting-heading"
            className="bg-ivory py-20 lg:py-24"
          >
            <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="reveal-up lg:col-span-4">
                <Eyebrow>Before you go</Eyebrow>

                <h2
                  id="visiting-heading"
                  className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-light leading-[1.1] text-foreground"
                >
                  Visiting information
                </h2>
              </div>

              <ul className="divide-y divide-border border-t border-border lg:col-span-8">
                {attraction.visiting.map((note) => (
                  <li
                    key={note}
                    className="flex gap-4 py-5 text-[15px] leading-[1.9] text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-3 h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-label="Directions" className="bg-ivory pb-20 lg:pb-24">
            <div className="container-page">
              <DirectionsPanel
                destination={attraction.name}
                mapsUrl={attraction.directionsUrl}
              />
            </div>
          </section>

          <div className="bg-ivory pb-24 lg:pb-32">
            <div className="container-page">
              <Link
                href="/attractions"
                className="group inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-olive transition-colors duration-300 hover:text-foreground"
              >
                <ArrowLeft
                  aria-hidden="true"
                  strokeWidth={1.4}
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                />
                Back to Attractions
              </Link>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
