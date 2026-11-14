import { PhotoCredit } from "@/components/attractions/PhotoCredit";
import { discoverPhotographyCredits } from "@/lib/discover";

/**
 * Attribution block required by the CC BY-SA photographs used on the page.
 * Client-supplied images are listed without a licence line.
 */
export function DiscoverCredits() {
  return (
    <section aria-labelledby="discover-credits-heading" className="bg-ivory py-14 lg:py-20">
      <div className="container-page">
        <div className="border-t border-border pt-6">
          <h2
            id="discover-credits-heading"
            className="text-[8px] uppercase tracking-[0.3em] text-muted/55"
          >
            Photography
          </h2>

          <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {discoverPhotographyCredits.map(({ label, credit }) => (
              <li
                key={label}
                className="flex flex-col gap-1.5 border-t border-border/70 pt-3"
              >
                <span className="text-[9px] uppercase leading-relaxed tracking-[0.2em] text-foreground/60">
                  {label}
                </span>

                {credit ? (
                  <PhotoCredit credit={credit} className="tracking-[0.12em]" />
                ) : (
                  <span className="text-[8px] uppercase tracking-[0.18em] text-muted/55">
                    Client photograph
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-3xl text-[10px] leading-relaxed text-muted/50">
            Licensed photographs are used under the terms linked above and have
            been cropped, resized and colour-graded for this page. The
            Nilambur Kovilakam photograph shows the Pattu Utsavam venue, not the
            festival itself.
          </p>
        </div>
      </div>
    </section>
  );
}
