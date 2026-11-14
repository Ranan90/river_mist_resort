import { MapPin, Navigation } from "lucide-react";

import { siteConfig } from "@/lib/site";

type DirectionsPanelProps = {
  destination: string;
  /**
   * Future integration point.
   *
   * Leave undefined until the client confirms the route and the Google Maps
   * setup. Supplying a verified URL switches this panel to an active link with
   * no layout changes.
   */
  mapsUrl?: string;
};

/**
 * Directions area for a destination.
 *
 * With no verified URL the control is genuinely disabled and labelled
 * "Directions coming soon" — it never pretends to work. Once `mapsUrl` is
 * provided the same panel renders a working link.
 */
export function DirectionsPanel({
  destination,
  mapsUrl,
}: DirectionsPanelProps) {
  return (
    <div className="border border-border bg-ivory-soft">
      <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14 lg:p-10">
        <div>
          <p className="eyebrow text-olive">
            <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
            Directions
          </p>

          <h2 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-light leading-[1.12] text-foreground">
            Getting to {destination}
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-[1.9] text-muted">
            Route details from {siteConfig.name} are being finalised with the
            client. A map and turn-by-turn directions will appear here once the
            route is confirmed.
          </p>

          <p className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted/80">
            <MapPin aria-hidden="true" strokeWidth={1.4} className="h-3.5 w-3.5" />
            From {siteConfig.name}, Nilambur, Kerala
          </p>
        </div>

        <div className="lg:justify-self-end">
          {mapsUrl ? (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-3 border border-forest px-7 py-4 text-[9px] uppercase tracking-[0.3em] text-forest transition-colors duration-300 hover:bg-forest hover:text-ivory focus-visible:bg-forest focus-visible:text-ivory"
            >
              <Navigation aria-hidden="true" strokeWidth={1.4} className="h-3.5 w-3.5" />
              Get Directions
            </a>
          ) : (
            <div className="flex flex-col items-start gap-3 lg:items-center">
              <button
                type="button"
                disabled
                aria-disabled="true"
                aria-describedby="directions-status"
                className="inline-flex cursor-not-allowed items-center justify-center gap-3 border border-border bg-beige/40 px-7 py-4 text-[9px] uppercase tracking-[0.3em] text-muted/60"
              >
                <Navigation aria-hidden="true" strokeWidth={1.4} className="h-3.5 w-3.5" />
                Get Directions
              </button>

              <p
                id="directions-status"
                className="text-[9px] uppercase tracking-[0.26em] text-muted/70"
              >
                Directions coming soon
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
