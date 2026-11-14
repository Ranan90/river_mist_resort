import Image from "next/image";

import { PhotoCredit } from "@/components/attractions/PhotoCredit";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  discoverImages,
  pattulsavamProgrammes,
  pattuHighlights,
} from "@/lib/discover";

/**
 * Two celebrations share the name Nilambur Pattu: the Kovilakam's six-day
 * temple observance and the municipality-led tourism festival that grew around
 * it. The section keeps them visually and editorially separate.
 *
 * Every photograph here shows the Vettakkorumakan Temple or the Kovilakam
 * grounds. No licensed photograph of the festival itself was available, so the
 * captions identify each image as the setting rather than a festival scene.
 */
export function FestivalSection() {
  const { festival, festivalGate, festivalGrounds } = discoverImages;

  return (
    <section
      id="pattu-utsavam"
      aria-labelledby="festival-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-forest py-24 text-ivory lg:py-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(192,160,98,0.14),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/35 to-transparent"
      />

      <div className="container-page relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow tone="dark">Nilambur Pattu Utsavam</Eyebrow>

            <h2
              id="festival-heading"
              className="mt-6 max-w-2xl font-display text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-[1.02] text-ivory"
            >
              The Temple,
              <br />
              <span className="italic text-gold/90">and the Town</span>
            </h2>

            <div className="mt-8 max-w-xl space-y-5">
              <p className="text-[15px] leading-[1.95] text-ivory/80">
                Every year in the Malayalam month of Dhanu, two celebrations
                share one name in Nilambur. One is a temple observance kept by
                the Nilambur Kovilakam. The other is a public tourism festival
                organised by the municipality and the town&rsquo;s trade bodies.
                They belong to the same season, but they are not the same thing.
              </p>

              <p className="text-sm leading-[1.95] text-ivory/60">
                The pages below take each in turn — first the rites and the
                obligations behind them, then the stages, music and carnival
                that surround them.
              </p>
            </div>

            <dl className="mt-9 flex flex-wrap gap-x-12 gap-y-5 border-t border-white/10 pt-6">
              <div>
                <dt className="font-display text-xl italic leading-none text-gold/80">
                  I
                </dt>
                <dd className="mt-2 text-[9px] uppercase tracking-[0.26em] text-ivory/55">
                  The temple observance
                </dd>
              </div>
              <div>
                <dt className="font-display text-xl italic leading-none text-gold/80">
                  II
                </dt>
                <dd className="mt-2 text-[9px] uppercase tracking-[0.26em] text-ivory/55">
                  The wider Pattulsavam
                </dd>
              </div>
            </dl>
          </div>

          <figure className="lg:col-span-4 lg:col-start-9 lg:pt-16">
            <div className="reveal-image relative aspect-[4/3] overflow-hidden border border-ivory/15 bg-forest-deep">
              <Image
                src={festivalGate.src}
                alt={festivalGate.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <figcaption className="mt-4">
              <p className="text-[9px] leading-relaxed uppercase tracking-[0.22em] text-ivory/55">
                The east gate of Nilambur Kovilakam
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="text-[9px] uppercase tracking-[0.2em] text-gold/70">
                  Heritage setting
                </p>
                <span aria-hidden="true" className="text-ivory/25">
                  ·
                </span>
                <p className="text-[9px] italic tracking-wide text-ivory/40">
                  Not a festival scene
                </p>
                {festivalGate.credit ? (
                  <PhotoCredit credit={festivalGate.credit} tone="dark" />
                ) : null}
              </div>
            </figcaption>
          </figure>
        </div>

        {/* Part I — the temple observance */}
        <div className="mt-20 grid gap-12 border-t border-white/10 pt-14 md:grid-cols-2 md:gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <figure className="lg:col-span-5">
            <div className="reveal-image relative aspect-[4/5] overflow-hidden border border-ivory/15 bg-forest-deep">
              <Image
                src={festival.src}
                alt={festival.alt}
                fill
                sizes="(min-width: 1024px) 38vw, (min-width: 768px) 47vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <figcaption className="mt-4">
              <p className="text-[9px] leading-relaxed uppercase tracking-[0.22em] text-ivory/55">
                The Vettakkorumakan Temple at Nilambur Kovilakam, where the
                Pattu Utsavam is held
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="text-[9px] uppercase tracking-[0.2em] text-gold/70">
                  Festival venue
                </p>
                <span aria-hidden="true" className="text-ivory/25">
                  ·
                </span>
                <p className="text-[9px] italic tracking-wide text-ivory/40">
                  Not a photograph of the festival
                </p>
                {festival.credit ? (
                  <PhotoCredit credit={festival.credit} tone="dark" />
                ) : null}
              </div>
            </figcaption>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
            <p className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-gold/80">
              <span className="font-display text-2xl italic leading-none text-gold/80">
                I
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-gold/35" />
              The temple observance
            </p>

            <h3 className="mt-5 max-w-xl font-display text-[clamp(1.9rem,3.4vw,3rem)] font-light leading-[1.05] text-ivory">
              Six Days of <span className="italic text-gold/90">Song</span>
            </h3>

            <div className="mt-7 space-y-5">
              <p className="text-sm leading-[1.95] text-ivory/70">
                The Pattu Utsavam belongs to the Vettakkorumakan Temple inside
                the Nilambur Kovilakam complex. The deity is worshipped here as
                Vettakkorumakan, the Kirata — forest-dwelling — form of
                Shiva&rsquo;s son. The annual observance is the Kovilakam&rsquo;s
                duty, and its records call it{" "}
                <span className="italic">Pattu atiyanthiram</span>.
              </p>

              <p className="text-sm leading-[1.95] text-ivory/60">
                <span className="italic">Pattu</span> means song. For six days,
                hymns are offered in the temple, traditionally led by the Kurup
                community. The festival also keeps a promise at the heart of its
                legend: that the deity would meet the people of the forest once
                every year. Members of Nilambur&rsquo;s tribal communities come
                down to the temple, and the Kovilakam receives them.
              </p>

              <p className="text-sm leading-[1.95] text-ivory/60">
                The Sarvani Sadya is served to all who come. The Komaram Thullal,
                the five-coloured Kalampattu, the elephants and the drums follow
                in turn, and the observance closes with the Ayyappan Kalampattu.
                These are rites, not a stage programme — a distinction worth
                holding on to as the town&rsquo;s larger festival begins.
              </p>
            </div>

            <blockquote className="mt-9 border-l border-gold/40 pl-6">
              <p className="font-display text-[1.55rem] font-light italic leading-[1.4] text-ivory/85">
                The tradition holds that his only condition was to meet his
                people once a year.
              </p>
              <footer className="mt-3 text-[9px] uppercase tracking-[0.26em] text-ivory/40">
                Temple tradition · Nilambur Kovilakam
              </footer>
            </blockquote>

            <dl className="mt-9 grid gap-x-8 gap-y-6 border-y border-white/10 py-6 sm:grid-cols-3">
              <div>
                <dt className="text-[9px] uppercase tracking-[0.28em] text-gold/75">
                  When
                </dt>
                <dd className="mt-2 text-[13px] leading-[1.7] text-ivory/65">
                  Dhanu 20, for six days
                </dd>
              </div>
              <div>
                <dt className="text-[9px] uppercase tracking-[0.28em] text-gold/75">
                  Season
                </dt>
                <dd className="mt-2 text-[13px] leading-[1.7] text-ivory/65">
                  Mid-December to mid-January
                </dd>
              </div>
              <div>
                <dt className="text-[9px] uppercase tracking-[0.28em] text-gold/75">
                  Kept by
                </dt>
                <dd className="mt-2 text-[13px] leading-[1.7] text-ivory/65">
                  Nilambur Kovilakam
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-[10px] leading-relaxed text-ivory/35">
              Dhanu 20 usually falls in early January. Dates follow the Malayalam
              calendar and move against the Gregorian year — confirm the current
              schedule with the temple before travelling.
            </p>
          </div>
        </div>

        <figure className="mt-20 lg:mt-24">
          <div className="reveal-image relative aspect-[16/7] overflow-hidden border border-ivory/15 bg-forest-deep">
            <Image
              src={festivalGrounds.src}
              alt={festivalGrounds.alt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <figcaption className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-[9px] uppercase tracking-[0.22em] text-ivory/55">
              The grounds of the Vettakkorumakan Temple at Nilambur Kovilakam
            </p>
            <span aria-hidden="true" className="text-ivory/25">
              ·
            </span>
            <p className="text-[9px] italic tracking-wide text-ivory/40">
              Photographed outside the festival season
            </p>
            {festivalGrounds.credit ? (
              <PhotoCredit credit={festivalGrounds.credit} tone="dark" />
            ) : null}
          </figcaption>
        </figure>

        <div className="mt-16 border-t border-white/10 pt-10 lg:mt-20 lg:pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-[9px] uppercase tracking-[0.3em] text-gold/80">
              The observance, in its own vocabulary
            </p>
            <p className="text-[9px] uppercase tracking-[0.24em] text-ivory/35">
              Rites &amp; customary roles
            </p>
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {pattuHighlights.map((highlight, index) => (
              <li
                key={highlight.title}
                className="reveal-up border-t border-white/15 pt-5"
              >
                <p className="text-[9px] uppercase tracking-[0.28em] text-gold/75">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h4 className="mt-3 font-display text-[1.4rem] font-light leading-tight text-ivory">
                  {highlight.title}
                </h4>

                <p className="mt-3 text-[13px] leading-[1.85] text-ivory/55">
                  {highlight.body}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-2xl text-[11px] leading-[1.8] text-ivory/40">
            These six belong to the temple observance. The concerts, drama,
            carnival and village fair described below belong to the wider public
            festival.
          </p>
        </div>

        {/* Part II — the municipality-led public festival */}
        <div className="relative mt-20 overflow-hidden bg-ivory px-6 py-12 text-forest sm:px-10 lg:mt-28 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(192,160,98,0.16),transparent_55%)]"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-olive">
                <span className="font-display text-2xl italic leading-none text-gold">
                  II
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-forest/20" />
                The wider Pattulsavam
              </p>

              <h3 className="mt-5 max-w-md font-display text-[clamp(1.9rem,3.4vw,3rem)] font-light leading-[1.05] text-forest">
                A Town Takes the <span className="italic">Stage</span>
              </h3>

              <div className="mt-7 space-y-5">
                <p className="text-sm leading-[1.95] text-foreground/80">
                  The Nilambur Pattulsavam is the town&rsquo;s public festival: a
                  newer and much larger undertaking, organised by Nilambur
                  Municipality with local trade bodies and workers&rsquo;
                  groups, and promoted with the support of the Malappuram
                  District Tourism Promotion Council. It grew around the temple
                  dates and now fills the town with stages, audiences and
                  visitors.
                </p>

                <p className="text-sm leading-[1.95] text-muted">
                  Its programme is municipal rather than liturgical — cultural
                  conferences, music and playback nights, drama and comedy, a
                  carnival, a festival village and a village fair. In some years
                  a nature camp and film exhibition have been added. None of
                  this is a temple ritual, and none of it is presented as one.
                </p>
              </div>

              <p className="mt-8 border-t border-forest/15 pt-5 text-[10px] leading-[1.8] text-muted">
                The public programme has in recent years run from late December
                into mid-January, wrapping around the temple observance. Its
                dates and line-up are set afresh each year.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[9px] uppercase tracking-[0.3em] text-olive">
                A documented public programme
              </p>

              <ul className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {pattulsavamProgrammes.map((programme, index) => (
                  <li
                    key={programme.title}
                    className="border-t border-forest/15 pt-4"
                  >
                    <p className="text-[9px] uppercase tracking-[0.28em] text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <h4 className="mt-2 font-display text-[1.2rem] font-light leading-tight text-forest">
                      {programme.title}
                    </h4>

                    <p className="mt-2 text-[12px] leading-[1.8] text-muted">
                      {programme.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* The distinction, stated plainly */}
        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3 lg:mt-16">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-gold/75">
              Who keeps it
            </p>
            <p className="mt-3 text-[13px] leading-[1.7] text-ivory/70">
              The temple observance: Nilambur Kovilakam
            </p>
            <p className="mt-1 text-[13px] leading-[1.7] text-ivory/40">
              The wider festival: the municipality and trade bodies
            </p>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-gold/75">
              Where it happens
            </p>
            <p className="mt-3 text-[13px] leading-[1.7] text-ivory/70">
              The temple observance: the temple precincts
            </p>
            <p className="mt-1 text-[13px] leading-[1.7] text-ivory/40">
              The wider festival: town stages and grounds
            </p>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-gold/75">
              What it is
            </p>
            <p className="mt-3 text-[13px] leading-[1.7] text-ivory/70">
              The temple observance: vows, hymns and feast
            </p>
            <p className="mt-1 text-[13px] leading-[1.7] text-ivory/40">
              The wider festival: concerts, drama and carnival
            </p>
          </div>
        </div>

        <p className="mt-12 max-w-2xl font-display text-[1.45rem] font-light italic leading-[1.5] text-ivory/60 lg:mt-16">
          The rites belong to the temple. The celebrations belong to the town.
          Nilambur&rsquo;s January needs both.
        </p>
      </div>
    </section>
  );
}
