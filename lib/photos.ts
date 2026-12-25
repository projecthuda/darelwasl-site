/**
 * Pictures. `photos` are photographs of Jeddah, crops of three pictures taken from the International Space
 * Station, each with its source and licence. `art` is the one picture of our own: three pages of the booklet,
 * made by scripts/pdf.mjs. Nothing on the site is a rendered or generated picture.
 * Masters live in assets/photos and assets/art; scripts/images.mjs builds AVIF and WebP at PHOTO_WIDTHS,
 * plus the master's own width, into public/img.
 */
export const PHOTO_WIDTHS = [480, 720, 960, 1280, 1920] as const;

export const widthsFor = (width: number) => [...PHOTO_WIDTHS.filter((w) => w < width), width];

export type PhotoCredit = {
  title: string;
  author: string;
  licence: string;
  licenceUrl: string;
  source: string;
  changes: string;
};

export type PhotoInfo = {
  width: number;
  height: number;
  alt: string;
  /** The caption: where the photo was taken. */
  place: string;
  credit: PhotoCredit;
};

export type ArtInfo = { width: number; height: number; alt: string };

const nasa = {
  author: "NASA",
  licence: "public domain",
  licenceUrl: "https://www.nasa.gov/nasa-brand-center/images-and-media/",
};
const day = { ...nasa, title: "ISS010-E-20261, 19 March 2005", source: "https://images.nasa.gov/details/iss010e20261" };
const night = {
  ...nasa,
  title: "ISS064-E-021924, 9 January 2021",
  source: "https://images.nasa.gov/details/iss064e021924",
};
const roads = {
  ...nasa,
  title: "ISS068-E-076629, 26 March 2023",
  source: "https://images.nasa.gov/details/iss068e076629",
};
const cropped = "Cropped, resized and colour graded.";

export const photos = {
  "jeddah-coast": {
    width: 1768,
    height: 1941,
    alt: "Jeddah from above: the Red Sea and its reefs, the port, and the city behind it",
    place: "Jeddah, its port and the reefs of the Red Sea, seen from the International Space Station",
    credit: { ...day, changes: "Turned so that north is up, cropped and colour graded." },
  },
  "jeddah-coast-strip": {
    width: 1768,
    height: 706,
    alt: "Jeddah from above: the Red Sea and its reefs, the port, and the city behind it",
    place: "Jeddah, its port and the reefs of the Red Sea, seen from the International Space Station",
    credit: { ...day, changes: "Turned so that north is up, cropped and colour graded." },
  },
  "jeddah-port": {
    width: 1365,
    height: 924,
    alt: "The port of Jeddah from above, with its docks, warehouses and the reefs in front",
    place: "The port of Jeddah, seen from the International Space Station",
    credit: { ...day, changes: cropped },
  },
  "jeddah-lagoon": {
    width: 1273,
    height: 863,
    alt: "The lagoon north of Jeddah’s port from above, with islands and city streets around it",
    place: "The lagoon north of the port, Jeddah, seen from the International Space Station",
    credit: { ...day, changes: cropped },
  },
  "jeddah-city": {
    width: 1334,
    height: 863,
    alt: "City blocks and main roads of Jeddah from above",
    place: "City blocks in Jeddah, seen from the International Space Station",
    credit: { ...day, changes: cropped },
  },
  "jeddah-industry": {
    width: 1364,
    height: 1024,
    alt: "Factories and warehouses in the south of Jeddah from above, where the city meets the desert",
    place: "Factories and warehouses in the south of Jeddah, seen from the International Space Station",
    credit: { ...day, changes: cropped },
  },
  "jeddah-night": {
    width: 2395,
    height: 1633,
    alt: "The lights of Jeddah along the dark Red Sea coast at night",
    place: "Jeddah at night, seen from the International Space Station",
    credit: { ...roads, changes: cropped },
  },
  "jeddah-makkah-night": {
    width: 2560,
    height: 1559,
    alt: "Jeddah and Makkah at night, joined by lit roads through the dark desert",
    place: "Jeddah, on the left, and Makkah at night, seen from the International Space Station",
    credit: { ...roads, changes: cropped },
  },
  "jeddah-streets-night": {
    width: 2560,
    height: 1658,
    alt: "The street grid of Jeddah lit up at night, with the airport at the left",
    place: "The streets of Jeddah at night, seen from the International Space Station",
    credit: { ...night, changes: cropped },
  },
} satisfies Record<string, PhotoInfo>;

export const art = {
  booklet: {
    width: 1800,
    height: 1160,
    alt: "Three pages of the booklet Opening a company in Jeddah: the contents, the cover and a page that compares three pump companies",
  },
} satisfies Record<string, ArtInfo>;

export type PhotoName = keyof typeof photos;
export type ArtName = keyof typeof art;
export type PictureName = PhotoName | ArtName;

export const isPhoto = (name: PictureName): name is PhotoName => name in photos;
export const picture = (name: PictureName): ArtInfo => (isPhoto(name) ? photos[name] : art[name]);

/** The picture at the top of each service page, and which part of it to keep. */
export const SERVICE_IMAGE: Record<string, [PictureName, string?]> = {
  activation: ["jeddah-night", "50% 55%"],
  "pro-services": ["jeddah-city", "40% 60%"],
  "attestation-translation": ["jeddah-coast", "30% 30%"],
  "trademark-registration": ["jeddah-streets-night", "50% 50%"],
  "investor-residency": ["jeddah-makkah-night", "30% 50%"],
};
