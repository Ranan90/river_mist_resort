import { Eyebrow } from "@/components/ui/Eyebrow";
import { galleryImages } from "@/lib/gallery";

/**
 * Editorial introduction between the banner and the photographs.
 *
 * The left column carries the collection's facts as a quiet index; the right
 * column gives the supplied introduction room to breathe in the display face.
 */
export function GalleryIntro() {
  return (
    <section
      aria-labelledby="gallery-intro-heading"
      className="bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Eyebrow>Through the lens</Eyebrow>

            <dl className="mt-8 max-w-[16rem] border-t border-forest/15">
              <div className="flex items-baseline justify-between gap-4 border-b border-forest/10 py-4">
                <dt className="text-[9px] uppercase tracking-[0.28em] text-olive">
                  Photographs
                </dt>
                <dd className="font-display text-xl text-forest">
                  {galleryImages.length}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-forest/10 py-4">
                <dt className="text-[9px] uppercase tracking-[0.28em] text-olive">
                  Setting
                </dt>
                <dd className="text-right font-display text-lg leading-tight text-forest">
                  Nilambur,
                  <br />
                  Kerala
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="text-[9px] uppercase tracking-[0.28em] text-olive">
                  River
                </dt>
                <dd className="text-right font-display text-lg leading-tight text-forest">
                  Kuthirapuzha
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8 lg:col-start-5">
            <h2
              id="gallery-intro-heading"
              className="font-display text-[clamp(1.75rem,3.4vw,2.9rem)] font-light leading-[1.35] tracking-[-0.005em] text-forest"
            >
              Discover the beauty of RiverMist through moments captured across
              our peaceful riverside retreat.
            </h2>

            <p className="mt-7 max-w-2xl text-[15px] leading-[1.95] text-forest/65">
              From serene natural surroundings to thoughtfully designed spaces,
              every photograph tells a story of relaxation and connection with
              nature.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-12 bg-gold/70" />
              <p className="text-[9px] uppercase tracking-[0.28em] text-olive">
                A collection from the resort and its riverside grounds
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
