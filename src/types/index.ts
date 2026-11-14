import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Accommodation = {
  title: string;
  detail?: string;
};

export type Facility = {
  label: string;
  icon: LucideIcon;
};

/** Playback state of the hero film, surfaced in the hero UI. */
export type FilmPhase = "loading" | "playing" | "paused" | "error";

/**
 * A single "at a glance" fact about a destination.
 *
 * `value` is left undefined until the client confirms the detail; the UI then
 * renders "Information to be confirmed" instead of guessing.
 */
export type AttractionInfoField = {
  label: string;
  value?: string;
};

export type AttractionHighlight = {
  title: string;
  body: string;
};

/** Attribution for a destination photograph published under a reuse licence. */
export type AttractionImageCredit = {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type AttractionImage = {
  src: string;
  alt: string;
  credit?: AttractionImageCredit;
};

/**
 * A nearby destination.
 *
 * `image` stays `null` until a genuine client photograph is supplied — the UI
 * falls back to a clearly labelled placeholder rather than stock imagery.
 * Sourced photographs keep their author and licence alongside the data so the
 * credit travels with the image; client-supplied photographs carry no credit.
 */
export type Attraction = {
  slug: string;
  name: string;
  /** Minimal category label used on cards and the detail hero. */
  category: string;
  /** Town / district label. */
  location: string;
  /** One-line introduction used on the listing card. */
  summary: string;
  /** Short line beneath the destination name on the detail hero. */
  tagline: string;
  overview: string[];
  highlights: AttractionHighlight[];
  /**
   * "At a glance" visitor fields. Left empty for open natural destinations,
   * which have no fixed hours, fees or restrictions.
   */
  info: AttractionInfoField[];
  /**
   * Client-confirmed guidance on when to visit. Rendered in place of the
   * visitor information panel when `info` is empty.
   */
  bestTime?: string;
  visiting: string[];
  image: AttractionImage | null;
  /**
   * Verified Google Maps link. Left undefined until the client confirms the
   * route; the directions panel stays disabled while it is absent.
   */
  directionsUrl?: string;
  seo: {
    title: string;
    description: string;
  };
};
