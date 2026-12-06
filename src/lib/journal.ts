/**
 * The RiverMist Journal.
 *
 * Every story lives here so the index, article routes and related-story rail
 * all read from one source. Photographs point at files already in
 * `public/images`; no stock or generated imagery is used.
 *
 * Publication dates are deliberately omitted until the client confirms them.
 * The Sreenath Bhasi story is held as a placeholder: the approved article text
 * has not been supplied, so no account of the visit has been invented.
 */

export const journalCategories = [
  "All Stories",
  "Resort Experiences",
  "Special Moments",
  "Food & Dining",
  "Work & Retreats",
  "Guest Stories",
  "Nature & Slow Living",
] as const;

export type JournalCategoryFilter = (typeof journalCategories)[number];
export type JournalCategory = Exclude<JournalCategoryFilter, "All Stories">;

export type JournalBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string };

export type JournalImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Focal point used when the layout crops the photograph. */
  position?: string;
};

export type JournalArticle = {
  slug: string;
  title: string;
  category: JournalCategory;
  excerpt: string;
  image: JournalImage;
  featured?: boolean;
  /** ISO date. Left undefined until a verified publication date is available. */
  date?: string;
  photoCredit?: string;
  body: JournalBlock[];
  /**
   * Present only when the approved article text is still missing. The article
   * page renders this as a clearly labelled placeholder instead of inventing
   * an account of the occasion.
   */
  placeholder?: string;
};

/** Opening photograph for the Journal index. */
export const journalHeroImage: JournalImage = {
  src: "/images/gallery/photo_6032854095422492367_y.jpg",
  alt: "A leather chair beneath a mango tree in the garden at RiverMist Resort",
  width: 577,
  height: 1280,
  position: "50% 55%",
};

export const journalArticles: JournalArticle[] = [
  {
    slug: "the-river-sets-the-pace",
    title: "The River Sets the Pace",
    category: "Nature & Slow Living",
    excerpt:
      "At RiverMist, the Kuthirapuzha is more than a view. It is the quiet measure of the day — a reason to wake early and leave the afternoon open.",
    image: {
      src: "/images/hd/home page hd.jpg",
      alt: "The Kuthirapuzha River moving between green, tree-lined banks near RiverMist Resort",
      width: 960,
      height: 1280,
      position: "50% 55%",
    },
    featured: true,
    body: [
      {
        type: "paragraph",
        text: "RiverMist sits on the banks of the Kuthirapuzha, in Nilambur. The river is the first thing you notice and, after a while, the thing that sets the rhythm of everything else.",
      },
      { type: "heading", text: "A morning without an alarm" },
      {
        type: "paragraph",
        text: "From the river-view balcony and patio, the day begins with moving water rather than traffic. There is no schedule to keep. A cup of chai, a chair in the shade, and the sound of the river are enough.",
      },
      { type: "heading", text: "The garden in between" },
      {
        type: "paragraph",
        text: "Between the rooms and the water, the grounds are layered with palms, bamboo and moss-covered stone. Paths lead through the garden without hurrying towards a destination. The point is the walk itself.",
      },
      { type: "heading", text: "Leave the afternoon open" },
      {
        type: "paragraph",
        text: "Slow living here is not a programme. It is what happens when breakfast is included, the Wi-Fi is fast enough for a message home, and nothing on the itinerary demands to be done. Read on the veranda. Sit under the mango tree. Watch the light change.",
      },
      {
        type: "paragraph",
        text: "Nilambur's teak forests and river country are close by when you want them. But the quieter pleasure of RiverMist is staying put.",
      },
    ],
  },
  {
    slug: "the-veranda-in-the-late-afternoon",
    title: "The Veranda, in the Late Afternoon",
    category: "Resort Experiences",
    excerpt:
      "A long veranda, a low table and the garden just beyond. At RiverMist, the best room in the house is often the one outside it.",
    image: {
      src: "/images/gallery/photo_6032854095422492351_y.jpg",
      alt: "A shaded veranda with white garden chairs, hanging lanterns and timber flooring at RiverMist Resort",
      width: 499,
      height: 1280,
      position: "50% 52%",
    },
    body: [
      {
        type: "paragraph",
        text: "The veranda runs along the edge of the house, its timber floor laid in warm, uneven tones. White garden chairs are gathered around a small table. Lanterns hang overhead. Beyond the railing, the garden is thick with palms and bamboo.",
      },
      { type: "heading", text: "A place for the unhurried hour" },
      {
        type: "paragraph",
        text: "It is a place for the hours that do not need filling: the second cup of coffee, a book left open, a conversation that pauses to listen to the river.",
      },
      {
        type: "paragraph",
        text: "The resort's facilities include a river-view balcony and patio, and a spacious dining and seating area. The veranda belongs to the same idea — room to sit, room to gather, and no pressure to move on.",
      },
      { type: "heading", text: "When the lanterns come on" },
      {
        type: "paragraph",
        text: "In the evening, the lanterns are lit and the garden turns from green to shadow. The veranda is still there, and so is the quiet.",
      },
      {
        type: "paragraph",
        text: "You do not need to book a table or claim a chair. You simply sit down.",
      },
    ],
  },
  {
    slug: "a-wedding-portrait-session-in-the-garden",
    title: "A Wedding Portrait Session in the Garden",
    category: "Special Moments",
    excerpt:
      "Bamboo, lawn and soft afternoon light: a portrait session that used the garden as its backdrop.",
    image: {
      src: "/images/marraige photoshoot/photo_6032854095422492332_y.jpg",
      alt: "A groom in a green sherwani and his friends in dark kurtas standing together among bamboo at RiverMist Resort",
      width: 1280,
      height: 854,
      position: "50% 45%",
    },
    body: [
      {
        type: "paragraph",
        text: "Some of the most memorable photographs taken at RiverMist are not of the river at all. They are of people, dressed for an occasion, standing in the garden.",
      },
      {
        type: "paragraph",
        text: "This portrait session moved between the lawn and the bamboo grove. The groom wore a deep green sherwani; his friends wore black kurtas and white trousers. The garden supplied the colour and texture — tall golden bamboo, broad leaves and soft, even light.",
      },
      { type: "heading", text: "A living backdrop" },
      {
        type: "paragraph",
        text: "The grounds are not a formal venue with a fixed backdrop. They are a working garden, which is what makes them useful for photographs: the light changes, the leaves move, and no two frames are quite the same.",
      },
      { type: "heading", text: "Room to gather, room to step away" },
      {
        type: "paragraph",
        text: "For couples and families who want portraits without leaving the resort, the garden and veranda offer distinct settings within a few minutes' walk. There is space to gather, and space to step away.",
      },
      {
        type: "paragraph",
        text: "These photographs come from a wedding portrait session at the resort. They are shared as a record of the occasion.",
      },
    ],
  },
  {
    slug: "chai-taken-slowly",
    title: "Chai, Taken Slowly",
    category: "Food & Dining",
    excerpt:
      "Two cups, a mossy courtyard and nowhere else to be. A small ritual that says more about a stay than any menu could.",
    image: {
      src: "/images/gallery/photo_6032854095422492371_y.jpg",
      alt: "Two cups of chai held over a moss-covered garden courtyard at RiverMist Resort",
      width: 960,
      height: 1280,
      position: "50% 58%",
    },
    body: [
      {
        type: "paragraph",
        text: "There is a particular kind of pause that arrives with a cup of chai in a garden. The cup is warm. The air is soft. The moss between the paving stones is very green.",
      },
      { type: "heading", text: "Breakfast, and after" },
      {
        type: "paragraph",
        text: "Breakfast at RiverMist is complimentary, and the dining and seating area is spacious enough for families and groups. Beyond that, the day is yours to arrange.",
      },
      {
        type: "paragraph",
        text: "Beyond the dining room, the grounds offer quieter corners: a bench under the mango tree, a chair on the veranda, a step beside the courtyard.",
      },
      { type: "heading", text: "A cup, carried outside" },
      {
        type: "paragraph",
        text: "The chai in these photographs was made simply and carried out to the garden. It is not a signature experience or a tasting menu. It is a cup of tea, taken where the garden can be seen and the river can be heard.",
      },
      {
        type: "paragraph",
        text: "Sometimes that is the whole point.",
      },
    ],
  },
  {
    slug: "a-change-of-desk",
    title: "A Change of Desk",
    category: "Work & Retreats",
    excerpt:
      "Fast Wi-Fi, a long table and a garden outside the window. For a few days, work can look a little different.",
    image: {
      src: "/images/about-interior.webp",
      alt: "The double-height hall, pendant lights and staircase at RiverMist Resort",
      width: 1920,
      height: 1080,
      position: "50% 50%",
    },
    body: [
      {
        type: "paragraph",
        text: "Working from a resort is not about escaping work. It is about changing the room it happens in.",
      },
      {
        type: "paragraph",
        text: "RiverMist has high-speed Wi-Fi, workspaces and collaborative lounges, along with a spacious dining and seating area. The practical things are covered.",
      },
      { type: "heading", text: "The room between meetings" },
      {
        type: "paragraph",
        text: "The house has a double-height hall and staircase, with windows that bring the garden in. It is an easy place to take a call, then close the laptop and walk outside.",
      },
      {
        type: "paragraph",
        text: "For small teams, the lounges offer room to think together without the formality of a conference room. For solo travellers, the veranda and patio offer a quieter desk.",
      },
      {
        type: "paragraph",
        text: "The river does not care about your inbox. That is, more or less, the benefit.",
      },
      {
        type: "paragraph",
        text: "Bring the work. Leave the commute.",
      },
    ],
  },
  {
    slug: "in-the-company-of-mango-trees",
    title: "In the Company of Mango Trees",
    category: "Nature & Slow Living",
    excerpt:
      "Two chairs, a shaded corner and a mango tree doing what it has always done: offering shade.",
    image: {
      src: "/images/gallery/photo_6032854095422492366_y.jpg",
      alt: "Two leather chairs beneath a mango tree on the veranda at RiverMist Resort",
      width: 800,
      height: 1280,
      position: "50% 52%",
    },
    body: [
      {
        type: "paragraph",
        text: "The mango tree leans over the veranda, its fruit hanging low enough to make you look up. Beneath it, two leather chairs and a white urn.",
      },
      {
        type: "paragraph",
        text: "This is not a designed lounge or a formal cabana. It is a corner of the garden that happens to be comfortable, and that is enough.",
      },
      { type: "heading", text: "Shade as an amenity" },
      {
        type: "paragraph",
        text: "The grounds at RiverMist are full of these small places: a bench under the old trees, a chair on the veranda, a mossy step beside the courtyard. They are simply there, asking nothing of you.",
      },
      {
        type: "paragraph",
        text: "In a place like this, shade is not a feature on a list. It is the reason to sit down.",
      },
      {
        type: "paragraph",
        text: "The river is close. The garden is closer. And the afternoon, for once, has nowhere else to be.",
      },
    ],
  },
  {
    slug: "sreenath-bhasi-at-rivermist",
    title: "A Guest Story: Sreenath Bhasi at RiverMist",
    category: "Guest Stories",
    excerpt:
      "A visit by actor Sreenath Bhasi, photographed at RiverMist Resort.",
    image: {
      src: "/images/actor bhasi/photo_6032854095422492335_y.jpg",
      alt: "Sreenath Bhasi in a white shirt beside another man, with a cake in front of a staircase at RiverMist Resort",
      width: 754,
      height: 1280,
      position: "50% 35%",
    },
    photoCredit: "Photograph supplied by RiverMist Resort.",
    body: [
      {
        type: "paragraph",
        text: "Actor Sreenath Bhasi visited RiverMist Resort. The photograph on this page was taken during that visit.",
      },
    ],
    placeholder:
      "The approved article text for this visit has not yet been supplied. We have not invented an account of the occasion, conversations or activities. This page will be completed when the confirmed story is available.",
  },
];

export function getJournalArticle(slug: string) {
  return journalArticles.find((article) => article.slug === slug);
}

export function getFeaturedArticle() {
  return (
    journalArticles.find((article) => article.featured) ?? journalArticles[0]
  );
}

/** Related stories: same category first, then the rest of the Journal. */
export function getRelatedArticles(article: JournalArticle, limit = 3) {
  const others = journalArticles.filter((item) => item.slug !== article.slug);
  const sameCategory = others.filter(
    (item) => item.category === article.category,
  );
  const rest = others.filter((item) => item.category !== article.category);

  return [...sameCategory, ...rest].slice(0, limit);
}

/** Rough reading time, derived from the article body. */
export function journalReadingTime(article: JournalArticle) {
  const words = article.body
    .map((block) => (block.type === "paragraph" ? block.text : ""))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

/** Format an ISO date for display. Dates are only rendered when supplied. */
export function formatJournalDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
