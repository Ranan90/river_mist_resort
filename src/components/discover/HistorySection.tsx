import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { discoverImages, historyMilestones } from "@/lib/discover";

/**
 * First editorial chapter: an asymmetric photograph-and-text spread followed by
 * the verified chronology. Every date here is recorded in the research notes.
 */
export function HistorySection() {
  return (
    <section
      id="history"
      aria-labelledby="history-heading"
      className="scroll-mt-24 bg-ivory py-24 lg:py-40"
    >
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-16">
          <figure className="md:col-span-1 lg:col-span-5">
            <div className="reveal-image relative aspect-[4/5] overflow-hidden bg-beige">
              <Image
                src={discoverImages.history.src}
                alt={discoverImages.history.alt}
                fill
                sizes="(min-width: 1024px) 38vw, (min-width: 768px) 47vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[9px] uppercase tracking-[0.22em] text-muted/70">
              <span className="text-foreground/70">Conolly&rsquo;s Plot</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span>Nilambur, Kerala</span>
            </figcaption>
          </figure>

          <div className="md:col-span-1 lg:col-span-6 lg:col-start-7 lg:pt-6">
            <Eyebrow>History &amp; heritage</Eyebrow>

            <h2
              id="history-heading"
              className="mt-6 max-w-xl font-display text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-[1.02] text-foreground"
            >
              A Legacy Rooted in <span className="italic">Nature</span>
            </h2>

            <div className="mt-8 space-y-5">
              <p className="text-[15px] leading-[1.95] text-foreground/80">
                Nilambur sits at the foot of the Western Ghats in Malappuram
                district, where the Chaliyar river winds through some of
                Kerala&rsquo;s oldest teak country. The town is known as the
                Land of Teaks — a name earned over generations of forestry,
                craftsmanship and royal patronage.
              </p>

              <p className="text-sm leading-[1.95] text-muted">
                The Nilambur Kovilakam, the seat of the local royal house, is
                associated with the region from the thirteenth century. Its
                fortunes were tied to the forests around it, and teak became
                both a source of wealth and a defining part of the
                town&rsquo;s identity.
              </p>

              <p className="text-sm leading-[1.95] text-muted">
                In 1846, under H. V. Conolly, Collector of Malabar, teak was
                planted at what is now Conolly&rsquo;s Plot. With the nursery
                work of Chathu Menon, Nilambur became central to the story of
                systematic teak cultivation in India. The plot was set aside for
                preservation in 1993 and remains the world&rsquo;s oldest teak
                plantation — home, too, to the Kannimari, a teak regarded as
                the oldest in the plot.
              </p>

              <p className="text-sm leading-[1.95] text-muted">
                That inheritance is still visible in the landscape: in the tall
                plantations, in the Nilambur&ndash;Shoranur railway built to
                carry its timber, and in a town that continues to measure its
                identity against the tree.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-border pt-9 lg:mt-28 lg:pt-11">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-[9px] uppercase tracking-[0.3em] text-olive">
              A brief chronology
            </p>
            <p className="text-[9px] uppercase tracking-[0.24em] text-muted/60">
              Nilambur &amp; its teak
            </p>
          </div>

          <ol className="mt-9 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
            {historyMilestones.map((milestone, index) => (
              <li
                key={milestone.year}
                className="reveal-up border-t border-forest/15 pt-5"
              >
                <p className="text-[9px] uppercase tracking-[0.28em] text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <p className="mt-3 font-display text-[1.65rem] font-light leading-none text-forest">
                  {milestone.year}
                </p>

                <h3 className="mt-3 text-[9px] uppercase tracking-[0.26em] text-olive">
                  {milestone.title}
                </h3>

                <p className="mt-3 text-[13px] leading-[1.85] text-muted">
                  {milestone.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
