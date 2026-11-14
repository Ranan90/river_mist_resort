import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { accommodation, facilities } from "@/lib/content";

export function AccommodationSection() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="scroll-mt-24 bg-forest py-24 text-ivory lg:py-36"
    >
      <div className="container-page">
        <div className="grid gap-14 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow tone="dark">Accommodation &amp; Facilities</Eyebrow>

            <h2
              id="facilities-heading"
              className="mt-6 font-display text-[clamp(2.75rem,5vw,4.75rem)] font-light leading-[0.98] tracking-[-0.01em] text-ivory"
            >
              Rest, gather,
              <br />
              <span className="italic text-ivory/80">and settle in.</span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-[1.9] text-ivory/60">
              One premium suite with a river view and two further suites,
              alongside spaces for dining, working and gathering.
            </p>

            <ul className="mt-12">
              {accommodation.map((item, index) => (
                <li
                  key={item.title}
                  className="border-t border-white/10 py-6 last:border-b"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="w-5 shrink-0 text-[10px] tracking-[0.25em] text-gold/70">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="font-display text-2xl font-light text-ivory/95 sm:text-3xl">
                        {item.title}
                      </p>
                      {item.detail ? (
                        <p className="mt-1.5 text-[9px] uppercase tracking-[0.26em] text-ivory/45">
                          {item.detail}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <figure className="group">
              <div className="relative aspect-[16/10] overflow-hidden bg-forest-deep">
                <Image
                  src="/images/suite.webp"
                  alt="A suite at RiverMist Resort with a white bed and teal cushions"
                  fill
                  sizes="(min-width: 1024px) 55vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-forest-deep/80 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 pb-5 text-[9px] uppercase tracking-[0.28em] text-ivory/75">
                  <span>The premium suite</span>
                  <span className="text-gold/80">River view</span>
                </figcaption>
              </div>
            </figure>

            <div className="mt-5 grid grid-cols-2 gap-5">
              <figure className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
                  <Image
                    src="/images/dining.webp"
                    alt="The dining and seating area at RiverMist Resort, opening to the garden"
                    fill
                    sizes="(min-width: 1024px) 27vw, (min-width: 768px) 22vw, 50vw"
                    className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 text-[9px] uppercase tracking-[0.24em] text-ivory/45">
                  Dining and seating
                </figcaption>
              </figure>

              <figure className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
                  <Image
                    src="/images/patio.webp"
                    alt="A balcony seating corner overlooking the greenery at RiverMist Resort"
                    fill
                    sizes="(min-width: 1024px) 27vw, (min-width: 768px) 22vw, 50vw"
                    className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 text-[9px] uppercase tracking-[0.24em] text-ivory/45">
                  Balcony and patio
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-white/15 pt-10 lg:mt-24">
          <Eyebrow tone="dark">Facilities</Eyebrow>

          <ul className="mt-7 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-3 border-b border-white/10 py-4 text-[13px] text-ivory/70"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="h-4 w-4 shrink-0 text-gold"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
