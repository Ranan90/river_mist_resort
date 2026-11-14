import Image from "next/image";

import { Eyebrow } from "@/components/ui/Eyebrow";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-ivory py-24 lg:py-40"
    >
      <div className="container-page">
        <div className="grid items-start gap-16 md:grid-cols-2 md:gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="reveal-image relative aspect-[4/5] overflow-hidden bg-beige">
              <Image
                src="/images/about-interior.webp"
                alt="The double-height hall and staircase at RiverMist Resort"
                fill
                sizes="(min-width: 1024px) 46vw, (min-width: 768px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="relative z-10 -mt-14 ml-auto w-[62%] border-[8px] border-ivory md:absolute md:-bottom-16 md:-right-10 md:mt-0 md:w-[48%] md:border-[10px]">
              <div className="reveal-image relative aspect-[4/3] overflow-hidden bg-beige">
                <Image
                  src="/images/about-exterior.webp"
                  alt="The brick exterior of RiverMist Resort at dusk, framed by palms"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 24vw, 60vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-20">
            <Eyebrow>Discover RiverMist</Eyebrow>

            <h2
              id="about-heading"
              className="mt-6 font-display text-[clamp(2.5rem,4.4vw,4.25rem)] font-light leading-[1.02] tracking-[-0.01em] text-forest"
            >
              A retreat held by
              <br />
              <span className="italic">river and teak.</span>
            </h2>

            <div className="mt-8 space-y-5 text-[15px] leading-[1.9] text-forest/70">
              <p>
                RiverMist is a tranquil retreat situated along the serene banks
                of the Kuthirapuzha River in Nilambur, known as the Land of
                Teaks.
              </p>
              <p>
                The resort offers executive rooms and full apartments combining
                modern comforts with rustic charm.
              </p>
              <p>
                Its setting is suitable for relaxation, meaningful discussions
                and collaboration.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-forest/10 pt-6">
              <div>
                <dt className="text-[9px] uppercase tracking-[0.3em] text-olive">
                  The river
                </dt>
                <dd className="mt-2 font-display text-xl text-forest">
                  Kuthirapuzha
                </dd>
              </div>
              <div>
                <dt className="text-[9px] uppercase tracking-[0.3em] text-olive">
                  The land
                </dt>
                <dd className="mt-2 font-display text-xl text-forest">
                  Nilambur, Kerala
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
