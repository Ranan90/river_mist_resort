import Link from "next/link";

import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Quiet close to the Journal. No newsletter form, no invented testimonial —
 * just a return to the place the stories come from.
 */
export function JournalClosing() {
  return (
    <section
      aria-labelledby="journal-closing-heading"
      className="relative isolate overflow-hidden bg-forest py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-gold/5 blur-3xl"
      />

      <div className="container-page relative text-center">
        <div className="flex justify-center">
          <Eyebrow tone="dark">The next chapter</Eyebrow>
        </div>

        <h2
          id="journal-closing-heading"
          className="mx-auto mt-7 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1.05] tracking-[-0.01em] text-ivory"
        >
          Some stories are best{" "}
          <span className="italic text-ivory/80">lived.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-[1.9] text-ivory/55">
          The Journal is a record of what happens around the river. The rest is
          yours to write.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-gold/70 px-6 py-3 text-[9px] uppercase tracking-[0.28em] text-ivory transition-colors duration-300 hover:bg-gold hover:text-forest"
          >
            Plan a stay
          </Link>
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center border border-ivory/20 px-6 py-3 text-[9px] uppercase tracking-[0.28em] text-ivory/70 transition-colors duration-300 hover:border-ivory/50 hover:text-ivory"
          >
            View the gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
