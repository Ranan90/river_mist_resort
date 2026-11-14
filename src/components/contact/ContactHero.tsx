import Image from "next/image";

import { Breadcrumb } from "@/components/attractions/Breadcrumb";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Contact banner: the client's riverside photograph under a deep forest scrim,
 * with the page heading and introduction. Entrance motion reuses the existing
 * `hero-rise` animation, which is disabled for reduced-motion visitors.
 */
export function ContactHero() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="relative isolate flex min-h-[68svh] items-end overflow-hidden bg-forest-deep pb-16 pt-36 sm:min-h-[62svh] sm:pb-20 lg:min-h-[66svh] lg:pb-24"
    >
      <Image
        src="/images/hd/home page hd.jpg"
        alt="The Kuthirapuzha river flowing beneath an old rail bridge, framed by riverside trees near RiverMist Resort"
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-center"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-forest-deep/60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-forest-deep/95 via-forest-deep/35 to-forest-deep/55"
      />
      <div aria-hidden="true" className="hero-vignette absolute inset-0" />

      <div className="container-page relative z-10">
        <Breadcrumb
          tone="dark"
          items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <div className="mt-8 max-w-3xl">
          <Eyebrow tone="dark">Nilambur · Kerala</Eyebrow>

          <h1
            id="contact-heading"
            className="hero-rise mt-5 font-display text-[clamp(2.9rem,7vw,5.75rem)] font-light leading-[0.95] tracking-[-0.01em] text-ivory"
          >
            Let&rsquo;s <span className="italic">Connect</span>
          </h1>

          <p
            className="hero-rise mt-6 max-w-xl text-[15px] leading-[1.9] text-ivory/75"
            style={{ animationDelay: "180ms" }}
          >
            Whether you are planning a peaceful getaway or simply wish to know
            more about RiverMist, we would be delighted to hear from you.
          </p>
        </div>
      </div>
    </section>
  );
}
