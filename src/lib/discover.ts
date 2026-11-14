import type { AttractionImage, AttractionImageCredit } from "@/types";
import { attractionBanner } from "@/lib/attractions";

/**
 * Editorial content for the Discover Nilambur page.
 *
 * The visitor-facing copy below is limited to facts that appear in the sources
 * recorded in `docs/discover-nilambur-research.md`. Dates and claims that are
 * still being verified are deliberately left out of the page.
 */
export const discoverImages = {
  hero: attractionBanner,
  history: {
    src: "/images/discover-conollys-plot.webp",
    alt: "A curving paved path beneath the tall teak trees of Conolly's Plot in Nilambur",
  },
  festival: {
    src: "/images/nilambur-kovilakam-temple.webp",
    alt: "The inner courtyard of the Vettakkorumakan Temple at Nilambur Kovilakam, framed by carved wooden pillars and a red-tiled roof",
    credit: {
      author: "Vis M",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Nilambur_Kovilakam_temple.jpg",
    },
  },
  festivalGate: {
    src: "/images/nilambur-kovilakam-east-gate.webp",
    alt: "The pale yellow east gate of Nilambur Kovilakam, with arched windows and a dark tiled roof",
    credit: {
      author: "Vis M",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Nilambur_Kovilakam_east_gate.jpg",
    },
  },
  festivalGrounds: {
    src: "/images/nilambur-kovilakam-grounds.webp",
    alt: "A broad banyan tree and low white temple buildings across the grassy grounds of Nilambur Kovilakam",
    credit: {
      author: "Vis M",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Nilambur_Kovilakam_temple_05.jpg",
    },
  },
  experience: {
    src: "/images/hd/nedumkaayam hd.jpg",
    alt: "An old timber rail bridge over a broad green river, framed by dense tropical forest at Nedumkayam near Nilambur",
  },
  closing: {
    src: "/images/nilambur-teak-forest-closing.webp",
    alt: "Tall teak trunks rising from a carpet of green undergrowth in the Nilambur teak plantation",
    credit: {
      author: "Vengolis",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Nilambur_Teak_Plantation_0548.jpg",
    },
  },
} satisfies Record<string, AttractionImage>;

export type HistoryMilestone = {
  year: string;
  title: string;
  body: string;
};

/**
 * Verified milestones. Kerala Tourism and the Kerala Museum disagree slightly
 * on the first planting date (1842 operations versus the 1846 plantation), so
 * the page uses 1846, the date given by Kerala Tourism for Conolly's Plot.
 */
export const historyMilestones: HistoryMilestone[] = [
  {
    year: "13th century",
    title: "Nilambur Kovilakam",
    body: "A royal house takes shape on the banks of the Chaliyar, becoming a centre of local administration and cultural life.",
  },
  {
    year: "1846",
    title: "Conolly's Plot",
    body: "H. V. Conolly, Collector of Malabar, directs the planting of teak at Nilambur — the beginning of systematic teak cultivation in India.",
  },
  {
    year: "1927",
    title: "The timber railway",
    body: "The Nilambur–Shoranur line opens, carrying teak out of the forests towards the ports and markets beyond.",
  },
  {
    year: "1995",
    title: "Teak Museum",
    body: "The Kerala Forest Research Institute and the Kerala Forest Department open the world's first museum devoted to teak.",
  },
];

export type FestivalHighlight = {
  title: string;
  body: string;
};

/**
 * The temple observance. Each element is recorded in the sources listed in
 * `docs/discover-nilambur-research.md`; the wider public programme is kept
 * separate below so that entertainment is never presented as ritual.
 */
export const pattuHighlights: FestivalHighlight[] = [
  {
    title: "Pattu",
    body: "The devotional songs that give the festival its name, sung in praise of Vettakkorumakan. In temple tradition the verses are led by the Kurup community.",
  },
  {
    title: "Sarvani Sadya",
    body: "The Kovilakam's feast for the town and the forest communities. Serving continues until the Mooppan, the community head, says that his people have eaten their fill.",
  },
  {
    title: "Komaram Thullal",
    body: "The Komaram, regarded as the deity's messenger, dances as a customary presence at the temple rites.",
  },
  {
    title: "Kalampattu",
    body: "A ceremonial floor drawing in five colours, made to accompany song. The Valiya Kalampattu is among the observance's principal rites.",
  },
  {
    title: "Elephant procession",
    body: "Caparisoned elephants and drums form the procession, long a visual high point of the temple days.",
  },
  {
    title: "Tribal songs",
    body: "The traditional music of Nilambur's forest communities, honoured within the festival and named by Kerala Tourism as part of its heritage.",
  },
];

/**
 * The municipality-led tourism festival that runs around the temple dates.
 * These are public programmes, not temple rituals.
 */
export const pattulsavamProgrammes: FestivalHighlight[] = [
  {
    title: "Cultural stage programmes",
    body: "Cultural conferences and arts programmes open the public festival, often with invited speakers and performers.",
  },
  {
    title: "Music & playback nights",
    body: "Ghazal, playback singers, music bands and film-music nights have headlined the programme in past editions.",
  },
  {
    title: "Drama & comedy",
    body: "The Nilambur Balan memorial drama festival, comedy shows and staged entertainments form part of the bill.",
  },
  {
    title: "Carnival & festival village",
    body: "A carnival organised by local workers, and a festival village with a mega stage at Courtippadi.",
  },
  {
    title: "Village fair",
    body: "A village fair has been listed among the public attractions of the wider festival.",
  },
  {
    title: "Nature camp & film show",
    body: "A nature camp at Nilambur's nature study centre, with a slide-film exhibition on the town's history, tribal culture and biodiversity.",
  },
];

export const experienceNotes = [
  "Teak forests",
  "The Chaliyar",
  "Rainforest",
  "Hill country",
];

export const discoverPhotographyCredits: {
  label: string;
  credit?: AttractionImageCredit;
}[] = [
  {
    label: "Hero — Nilambur teak forest",
    credit: discoverImages.hero.credit,
  },
  {
    label: "Conolly's Plot — client photograph",
  },
  {
    label: "Pattu Utsavam venue — Nilambur Kovilakam temple",
    credit: discoverImages.festival.credit,
  },
  {
    label: "Nilambur Kovilakam — east gate",
    credit: discoverImages.festivalGate.credit,
  },
  {
    label: "Pattu Utsavam venue — temple grounds",
    credit: discoverImages.festivalGrounds.credit,
  },
  {
    label: "Nedumkayam — client photograph",
  },
  {
    label: "Closing — Nilambur teak plantation",
    credit: discoverImages.closing.credit,
  },
];
