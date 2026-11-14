import type {
  Attraction,
  AttractionImage,
  AttractionInfoField,
} from "@/types";

/**
 * Nearby destinations around RiverMist Resort.
 *
 * Editorial copy below is deliberately general and makes no unverified claims.
 * Every operational detail (hours, closing days, fees, restrictions) is left
 * undefined until the client confirms it, so the UI can render
 * "Information to be confirmed" rather than inventing a fact.
 *
 * Kakkadampoyil and Kurishupara are open natural destinations: the client has
 * confirmed there is no entry fee and no fixed visiting hours, so they carry no
 * `info` fields at all. Their panel is replaced by `bestTime` copy instead.
 *
 * To publish a detail later, add its `value` to the relevant field. Destination
 * photographs live in `public/images/`; sourced images carry their author and
 * licence in `image.credit`, which the UI renders as an attribution link.
 * Client-supplied photographs have no credit. To enable directions, add a
 * verified `directionsUrl` and the panel switches from its disabled state to a
 * working link.
 */

const nilamburLocation: AttractionInfoField = {
  label: "Location",
  value: "Nilambur, Malappuram district, Kerala",
};

/**
 * Banner photograph for the attractions listing.
 *
 * A licensed Wikimedia Commons image of the Nilambur teak plantation, cropped
 * and resized locally. Attribution is rendered with the banner.
 */
export const attractionBanner: AttractionImage = {
  src: "/images/nilambur-teak-forest-banner.webp",
  alt: "Sunlight filtering through the dense green canopy of a teak forest in Nilambur, Kerala",
  credit: {
    author: "Vengolis",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Nilambur_Teak_Plantation_0445.jpg",
  },
};

export const attractions: Attraction[] = [
  {
    slug: "teak-museum",
    name: "Teak Museum",
    category: "Heritage · Museum",
    location: "Nilambur, Kerala",
    summary:
      "A museum devoted to teak — the tree that shaped Nilambur's landscape and its reputation.",
    tagline: "The story of the tree that shaped Nilambur.",
    overview: [
      "Nilambur is known as the Land of Teaks, and the Teak Museum is where that reputation is examined in detail. Its exhibits trace the natural history of the tree, the long tradition of teak cultivation in the region, and the many ways its timber has been used.",
      "For guests at RiverMist, it is a natural first stop: an introduction to the forests and plantations that surround the resort, and useful context for the landscapes you will pass on the road.",
    ],
    highlights: [
      {
        title: "The natural history of teak",
        body: "Displays on the growth, anatomy and ecology of one of the region's most valued trees.",
      },
      {
        title: "Nilambur's forestry story",
        body: "Exhibits that place the museum within the wider tradition of teak cultivation in Nilambur.",
      },
      {
        title: "Timber and craft",
        body: "A look at how teak has been worked, from traditional carpentry to the objects and structures it has made possible.",
      },
    ],
    info: [
      { label: "Opening time" },
      { label: "Closing time" },
      { label: "Weekly closing day" },
      { label: "Entry fee" },
      { label: "Access restrictions" },
      nilamburLocation,
    ],
    visiting: [
      "Opening hours, weekly closures and entry charges have not yet been confirmed. Please check with the resort or the venue before travelling.",
      "The museum can be combined with Conolly's Plot, which is also in Nilambur.",
      "Allow the visit to be unhurried — the exhibits reward a slow read.",
    ],
    image: {
      src: "/images/hd/teak musuem hd.jpg",
      alt: "Landscaped gardens with clipped hedges, a fountain and mature trees on the grounds of the Teak Museum in Nilambur",
    },
    seo: {
      title: "Teak Museum, Nilambur",
      description:
        "A guide to the Teak Museum in Nilambur, Kerala — the story of teak, what to look for, and the details to confirm before your visit.",
    },
  },
  {
    slug: "conollys-plot",
    name: "Conolly's Plot",
    category: "Heritage · Plantation",
    location: "Nilambur, Kerala",
    summary:
      "A historic teak plantation in the heart of Nilambur, and a living record of the region's forestry tradition.",
    tagline: "Under the canopy of a historic teak plantation.",
    overview: [
      "Conolly's Plot preserves a stand of mature teak in Nilambur — a living record of the forestry tradition that gave the region its name as the Land of Teaks.",
      "The plot is best experienced slowly, on foot, beneath the canopy. The scale of the trees, the straightness of the trunks and the quiet inside the grove are reason enough to visit.",
    ],
    highlights: [
      {
        title: "A stand of mature teak",
        body: "Tall, closely planted teak that shows the scale the species can reach over time.",
      },
      {
        title: "Living forestry heritage",
        body: "A place that keeps Nilambur's plantation history visible in the landscape itself.",
      },
      {
        title: "A walk beneath the canopy",
        body: "An easy, shaded walk through the grove — the visit is a matter of looking, not rushing.",
      },
    ],
    info: [
      { label: "Opening time" },
      { label: "Closing time" },
      { label: "Weekly closing day" },
      { label: "Entry fee" },
      { label: "Access restrictions" },
      nilamburLocation,
    ],
    visiting: [
      "Access arrangements, opening hours and any entry charge have not yet been confirmed. Please check before travelling.",
      "The plot is visited on foot, so comfortable shoes are useful.",
      "It is a natural companion to the Teak Museum, also in Nilambur.",
    ],
    image: {
      src: "/images/conollys-plot-enhanced.webp",
      alt: "A curved paved path winding through the tall teak trees of Conolly's Plot in Nilambur",
      credit: {
        author: "Vengolis",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Nilambur_Teak_Plantation_0542.jpg",
      },
    },
    seo: {
      title: "Conolly's Plot, Nilambur",
      description:
        "A guide to Conolly's Plot in Nilambur, Kerala — a historic teak plantation, its highlights, and the details to confirm before you visit.",
    },
  },
  {
    slug: "kakkadampoyil",
    name: "Kakkadampoyil",
    category: "Hills · Nature",
    location: "Kozhikode district, Kerala",
    summary:
      "A hill settlement in the Western Ghats, known for green ridges, mist and slow, winding roads.",
    tagline: "Mist, green ridges and the quiet of the hills.",
    overview: [
      "Kakkadampoyil sits where the Western Ghats begin to rise — a hill settlement of green ridges, small roads and weather that shifts with the mist. The air is cooler here, and views open up between the trees as the road climbs.",
      "It is a destination for travellers who prefer landscape to itinerary: a slow drive, a stop for a view, a walk where the road ends. There is no single monument to see — the hills themselves are the attraction.",
    ],
    highlights: [
      {
        title: "Western Ghats scenery",
        body: "Layered green hills, steep slopes and views that open unexpectedly along the road.",
      },
      {
        title: "Mist and hill weather",
        body: "Cool air and drifting mist are part of the character of the place.",
      },
      {
        title: "A slow, scenic approach",
        body: "The drive is part of the visit — winding roads through plantation country, with the hills gathering around you.",
      },
    ],
    info: [],
    bestTime:
      "Sunrise and sunset offer particularly beautiful times to experience the natural scenery of Kakkadampoyil.",
    visiting: [
      "Kakkadampoyil is an open natural destination, with no entry fee and no fixed visiting hours.",
      "Hill weather can change quickly; carry a layer and let the drive take its time.",
      "Expect a rural hill setting rather than a formal visitor site.",
    ],
    image: {
      src: "/images/hd/kakkadampoyl hd.jpg",
      alt: "Walkers following a green grassy ridge beneath a clouded sky in the hills around Kakkadampoyil",
    },
    seo: {
      title: "Kakkadampoyil, Kerala",
      description:
        "A guide to Kakkadampoyil in the Western Ghats of Kerala — hill scenery, the best times to experience it, and what to expect on the drive.",
    },
  },
  {
    slug: "nedumkayam-rainforest",
    name: "Nedumkayam Rainforest",
    category: "Nature · Rainforest",
    location: "Nilambur, Kerala",
    summary:
      "Dense rainforest on the edge of the Nilgiri Biosphere Reserve, alive with birdsong and deep shade.",
    tagline: "Deep forest, clean air and the quiet of the Nilgiri hills.",
    overview: [
      "Nedumkayam is one of the densest rainforests in this part of Kerala, lying within the Nilgiri Biosphere Reserve to the east of Nilambur. The air is cool and damp, the canopy closes overhead, and the forest is loud with birds and insects rather than traffic.",
      "It is a place for walking: forest trails thread through the trees, and the landscape opens now and then onto streams, plantation edges and long views across the hills. Come prepared for a living forest rather than a manicured park.",
    ],
    highlights: [
      {
        title: "Nilgiri Biosphere Reserve",
        body: "The rainforest forms part of the Nilgiri Biosphere Reserve — protected hill country that stretches across the Western Ghats.",
      },
      {
        title: "Flora and fauna",
        body: "A dense habitat for a wide range of plants, birds and animals, best appreciated quietly and at a walking pace.",
      },
      {
        title: "Forest trails",
        body: "Walking trails are the heart of a visit here, leading through shaded forest and the transitional landscapes at its edges.",
      },
    ],
    info: [
      { label: "Opening time" },
      { label: "Closing time" },
      { label: "Weekly closing day" },
      { label: "Entry fee" },
      { label: "Access restrictions" },
      nilamburLocation,
    ],
    visiting: [
      "Opening hours, forest entry arrangements and any charges have not yet been confirmed. Please check with the resort before travelling.",
      "This is protected forest managed by the Kerala Forest Department, so access is organised around its conservation rules.",
      "Expect humidity, insects and rough ground; sturdy footwear and a light layer are worth packing.",
    ],
    image: {
      src: "/images/hd/nedumkaayam hd.jpg",
      alt: "An old timber rail bridge over a broad green river, framed by dense tropical forest near Nilambur",
    },
    seo: {
      title: "Nedumkayam Rainforest, Nilambur",
      description:
        "A guide to the Nedumkayam Rainforest near Nilambur, Kerala — a dense forest within the Nilgiri Biosphere Reserve, its highlights, and the details to confirm before you visit.",
    },
  },
  {
    slug: "kurishupara",
    name: "Kurishupara",
    category: "Nature · Viewpoint",
    location: "Malappuram district, Kerala",
    summary:
      "A rocky hilltop above the Nilambur countryside, where a cross marks the summit and the horizon opens in every direction.",
    tagline: "A hilltop cross, open sky and a wide green horizon.",
    overview: [
      "Kurishupara is a low rocky hill in Akampadam village, roughly fifteen kilometres from Nilambur and on the road towards Kakkadampoyil. A short climb brings you to the summit, where a cross and an Om symbol stand against the sky.",
      "The reward is the outlook: ridges falling away in layers, plantation country below, and weather that moves across the hills in mist and long shafts of light. It is a place to arrive early or stay late, when the light is at its most generous.",
    ],
    highlights: [
      {
        title: "The summit cross",
        body: "A cross and an Om symbol mark the top of the hill — the detail that gives Kurishupara its name.",
      },
      {
        title: "A wide hilltop outlook",
        body: "Open rock at the summit, with layered green ridges and plantation country spreading out below.",
      },
      {
        title: "On the road to Kakkadampoyil",
        body: "The hill sits on the route between Nilambur and Kakkadampoyil, making it an easy stop on a hill-country drive.",
      },
    ],
    info: [],
    bestTime:
      "Sunrise and sunset are ideal times to enjoy the surrounding scenery.",
    visiting: [
      "Kurishupara is an open natural destination, with no entry fee and no fixed visiting hours.",
      "The final stretch is a rocky climb, with a chain fixed to the rock to help the ascent; shoes with grip are useful.",
      "Mist can settle over the hill quickly, so allow for changing weather at the summit.",
    ],
    image: {
      src: "/images/kurishupara-enhanced.webp",
      alt: "A hilltop cross and an Om symbol silhouetted against a hazy golden sunset at Kurishupara, with a tent pitched on the rock",
    },
    seo: {
      title: "Kurishupara, Nilambur",
      description:
        "A guide to Kurishupara near Nilambur, Kerala — a hilltop viewpoint with a summit cross, wide views, and the best times to enjoy the scenery.",
    },
  },
];

export function getAttraction(slug: string): Attraction | undefined {
  return attractions.find((attraction) => attraction.slug === slug);
}

/**
 * Data accessor for the static route files. A missing slug is a build-time
 * configuration error, so it fails loudly rather than rendering an empty page.
 */
export function requireAttraction(slug: string): Attraction {
  const attraction = getAttraction(slug);

  if (!attraction) {
    throw new Error(`No attraction is configured for the slug "${slug}".`);
  }

  return attraction;
}
