import type { Metadata } from "next";

import { AttractionCard } from "@/components/attractions/AttractionCard";
import { PhotoCredit } from "@/components/attractions/PhotoCredit";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageBanner } from "@/components/ui/PageBanner";
import { attractionBanner, attractions } from "@/lib/attractions";

const photographyCredits = [
  { label: "Banner", credit: attractionBanner.credit },
  ...attractions.flatMap((attraction) =>
    attraction.image?.credit
      ? [{ label: attraction.name, credit: attraction.image.credit }]
      : [],
  ),
];

export const metadata: Metadata = {
  title: "Attractions",
  description:
    "Explore the natural beauty, heritage and landscapes around Nilambur — the Teak Museum, Conolly's Plot, Kakkadampoyil, Nedumkayam Rainforest and Kurishupara, near RiverMist Resort in Kerala.",
  keywords: [
    "Nilambur attractions",
    "Teak Museum Nilambur",
    "Conolly's Plot",
    "Kakkadampoyil",
    "Nedumkayam Rainforest",
    "Kurishupara",
    "places to visit near RiverMist Resort",
  ],
  alternates: {
    canonical: "/attractions",
  },
  openGraph: {
    type: "website",
    title: "Attractions | RiverMist Resort",
    description:
      "Explore the natural beauty, heritage and landscapes around Nilambur, Kerala — from historic teak plantations to the hills of the Western Ghats.",
    locale: "en_IN",
  },
};

export default function AttractionsPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <PageBanner
          image={attractionBanner.src}
          alt={attractionBanner.alt}
          eyebrow="Nilambur · Kerala"
          title="Attractions"
          credit={attractionBanner.credit}
          priority
        />

        <section
          aria-labelledby="attractions-intro-heading"
          className="bg-ivory pb-16 pt-20 sm:pt-24 lg:pb-20 lg:pt-32"
        >
          <div className="container-page">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Eyebrow>Around the resort</Eyebrow>

                <h2
                  id="attractions-intro-heading"
                  className="mt-6 max-w-md font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-light leading-[1.04] text-foreground"
                >
                  Discover the Beauty{" "}
                  <span className="italic">Around</span> RiverMist
                </h2>
              </div>

              <div className="lg:col-span-7 lg:pt-12">
                <p className="max-w-2xl text-[15px] leading-[1.95] text-muted">
                  Explore the natural beauty, heritage and landscapes
                  surrounding Nilambur. From historic teak plantations to scenic
                  hill destinations, discover places to visit during your stay
                  at RiverMist Resort.
                </p>

                <p className="mt-5 max-w-2xl text-sm leading-[1.9] text-muted/85">
                  Each destination has its own guide, bringing together what is
                  known about the place and what to check before you set out.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="featured-attractions-heading"
          className="bg-ivory pb-24 lg:pb-36"
        >
          <div className="container-page">
            <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-5 sm:mb-12">
              <h2
                id="featured-attractions-heading"
                className="font-display text-2xl font-light leading-tight text-foreground sm:text-3xl"
              >
                Featured destinations
              </h2>

              <p className="text-[9px] uppercase tracking-[0.28em] text-muted/70">
                Nilambur &amp; the Western Ghats
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-24">
              {attractions.map((attraction) => (
                <AttractionCard key={attraction.slug} attraction={attraction} />
              ))}
            </div>

            <div className="mt-16 border-t border-border pt-6 sm:mt-20">
              <p className="text-[8px] uppercase tracking-[0.3em] text-muted/55">
                Photography
              </p>

              <ul className="mt-4 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
                {photographyCredits.map(({ label, credit }) => (
                  <li
                    key={label}
                    className="flex flex-wrap items-baseline gap-x-2 text-[10px] text-muted/60"
                  >
                    <span className="uppercase tracking-[0.2em] text-foreground/60">
                      {label}
                    </span>
                    <span aria-hidden="true" className="text-border">
                      ·
                    </span>
                    {credit ? (
                      <PhotoCredit
                        credit={credit}
                        className="tracking-[0.12em]"
                      />
                    ) : null}
                  </li>
                ))}
              </ul>

              <p className="mt-4 max-w-2xl text-[10px] leading-relaxed text-muted/50">
                Licenced photographs are used under the terms linked above.
                Client-supplied photographs appear without a credit.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
