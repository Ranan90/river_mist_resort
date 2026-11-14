/**
 * Gallery photographs.
 *
 * Every file in `public/images/gallery` is represented here exactly once. The
 * intrinsic dimensions are kept so the masonry layout can reserve the right
 * amount of space before the images load, and so no photograph is distorted.
 */
export type GalleryImage = {
  src: string;
  alt: string;
  /** Short editorial label shown on hover and in the lightbox. */
  title: string;
  width: number;
  height: number;
  /** Focal point used when a photograph is cropped by the layout. */
  position?: string;
};

const imageDirectory = "/images/gallery";

export const galleryImages: GalleryImage[] = [
  {
    src: `${imageDirectory}/photo_6032854095422492357_y.jpg`,
    alt: "A quiet courtyard framed by tall palms, bamboo and moss-covered paving at RiverMist Resort",
    title: "Palms & Moss",
    width: 1067,
    height: 1280,
    position: "50% 55%",
  },
  {
    src: `${imageDirectory}/photo_6032854095422492310_y.jpg`,
    alt: "A slender palm rising through dense tropical greenery in the resort garden",
    title: "In the Garden",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492314_y.jpg`,
    alt: "A circular brick seat beneath a canopy of old trees on the lawn",
    title: "Under the Old Trees",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492311_y.jpg`,
    alt: "Stepped tyres forming a path down through riverside greenery towards the water",
    title: "Steps to the River",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492312_y.jpg`,
    alt: "A bamboo grove and open lawn beside the resort building",
    title: "Bamboo & Lawn",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492313_y.jpg`,
    alt: "A shaded lawn edged by tall trees and a low fence",
    title: "The Shaded Lawn",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492315_y.jpg`,
    alt: "Dense bamboo and tropical planting edging a quiet lawn at RiverMist",
    title: "Green Edges",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492316_y.jpg`,
    alt: "Rain-washed paving stones and a wet garden seen from under the resort veranda",
    title: "After the Rain",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492329_y.jpg`,
    alt: "The lawn and tree line at RiverMist Resort seen from the veranda",
    title: "From the Veranda",
    width: 1280,
    height: 721,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492318_y.jpg`,
    alt: "Still water reflecting palms and lush planting in a shallow garden pool",
    title: "Still Water",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492317_y.jpg`,
    alt: "A shallow reflecting pool beside a bamboo grove and brick paving",
    title: "Garden Pool",
    width: 721,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492354_y.jpg`,
    alt: "A brick pathway passing golden bamboo and layered tropical plants",
    title: "Bamboo Walk",
    width: 1067,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492355_y.jpg`,
    alt: "Bamboo, heliconia and bright ground cover in the resort garden",
    title: "Tropical Border",
    width: 1067,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492356_y.jpg`,
    alt: "Palms and lush planting surrounding a mossy paved courtyard",
    title: "Palm Courtyard",
    width: 1067,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492368_y.jpg`,
    alt: "A rain chain hanging beside a mango tree in a sheltered courtyard",
    title: "The Rain Chain",
    width: 1067,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492370_y.jpg`,
    alt: "A rain chain falling through bamboo onto moss-covered stone",
    title: "Rain & Bamboo",
    width: 1067,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492369_y.jpg`,
    alt: "Moss-covered paving meeting a planted garden bed beside a textured wall",
    title: "Moss Between Stones",
    width: 1067,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492348_y.jpg`,
    alt: "Rain-fed moss and a small frog on the damp garden stones",
    title: "Moss & Stone",
    width: 499,
    height: 1280,
    position: "50% 62%",
  },
  {
    src: `${imageDirectory}/photo_6032854095422492349_y.jpg`,
    alt: "A frog resting on moss-covered laterite in the garden",
    title: "Garden Life",
    width: 499,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492350_y.jpg`,
    alt: "Golden bamboo stems beside a mossy paved garden path",
    title: "Golden Bamboo",
    width: 499,
    height: 1280,
    position: "50% 58%",
  },
  {
    src: `${imageDirectory}/photo_6032854095422492371_y.jpg`,
    alt: "Two cups of chai held above a mossy garden courtyard",
    title: "Chai in the Garden",
    width: 960,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492366_y.jpg`,
    alt: "Two leather lounge chairs beneath a mango tree on the veranda",
    title: "An Afternoon Seat",
    width: 800,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492367_y.jpg`,
    alt: "A leather chair beneath a mango tree in a sheltered garden corner",
    title: "Under the Mango Tree",
    width: 577,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492351_y.jpg`,
    alt: "A shaded veranda with white garden chairs, lanterns and timber flooring",
    title: "The Veranda",
    width: 499,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492352_y.jpg`,
    alt: "Lantern light over a white table and chairs on the resort veranda",
    title: "Lantern Light",
    width: 499,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492353_y.jpg`,
    alt: "A red lantern hanging from a garden tree beside a weathered wall",
    title: "Red Lantern",
    width: 499,
    height: 1280,
  },
  {
    src: `${imageDirectory}/photo_6032854095422492319_y.jpg`,
    alt: "A laterite stone wall with potted plants at the corner of a resort building",
    title: "Laterite & Leaves",
    width: 721,
    height: 1280,
  },
];

/** Opening photograph for the gallery banner. */
export const galleryHeroImage: GalleryImage = galleryImages[9];

/** Photograph behind the closing statement. */
export const galleryClosingImage: GalleryImage = galleryImages[21];
