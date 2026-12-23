/**
 * Pictures. Two kinds: `photos` are photographs of Riyadh, each with its source
 * and licence; `art` is the firm's own still-life series, rendered for this site
 * from the scenes in assets/art/scenes (the checklist, the seal, the doorways).
 * Masters live in assets/photos and assets/art; scripts/images.mjs builds AVIF
 * and WebP at PHOTO_WIDTHS, plus the master's own width, into public/img.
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

export const photos = {
  "kafd-night": {
    width: 2560,
    height: 1920,
    alt: "Towers of the King Abdullah Financial District lit up at night in Riyadh",
    place: "King Abdullah Financial District, Riyadh, at night",
    credit: {
      title: "KAFD 6",
      author: "Kolaiel",
      licence: "CC0 1.0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:KAFD_6.jpg",
      changes: "Resized; a bank sign retouched out.",
    },
  },
  "kingdom-sunset": {
    width: 2560,
    height: 1707,
    alt: "Riyadh at sunset, with Kingdom Centre in front of the financial district",
    place: "Riyadh at sunset, with Kingdom Centre and the financial district behind it",
    credit: {
      title: "Riyadh Skyline showing the King Abdullah Financial District (KAFD) and the famous Kingdom Tower",
      author: "B.alotaby",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Riyadh_Skyline_showing_the_King_Abdullah_Financial_District_(KAFD)_and_the_famous_Kingdom_Tower_.jpg",
      changes: "Resized and cropped for display. The adapted image is shared under the same licence.",
    },
  },
  "kafd-metro": {
    width: 2560,
    height: 1920,
    alt: "The white ribbed canopy of the KAFD metro station in Riyadh",
    place: "KAFD metro station, Riyadh",
    credit: {
      title: "KAFD 51",
      author: "Kolaiel",
      licence: "CC0 1.0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:KAFD_51.jpg",
      changes: "Resized; bank signs retouched out.",
    },
  },
} satisfies Record<string, PhotoInfo>;

export const art = {
  "hero-d": {
    width: 2400,
    height: 1500,
    alt: "A printed company setup checklist on a blue folder, half of its boxes ticked, in diamond-shaped sunlight",
  },
  "hero-m": {
    width: 1290,
    height: 1290,
    alt: "A printed company setup checklist on a blue folder, half of its boxes ticked, in diamond-shaped sunlight",
  },
  doors: {
    width: 2400,
    height: 1350,
    alt: "Three white-framed doorways in a sunlit Najdi mud-plaster wall under a blue sky",
  },
  enfilade: {
    width: 2400,
    height: 1500,
    alt: "A row of open doorways in Najdi walls, one behind another, leading to blue sky",
  },
  "enfilade-m": {
    width: 1200,
    height: 1500,
    alt: "A row of open doorways in Najdi walls, one behind another, leading to blue sky",
  },
  cards: {
    width: 1800,
    height: 1500,
    alt: "Printed cards for National Address, zakat and tax, social insurance, Chamber of Commerce and government portals, each ticked",
  },
  folders: {
    width: 1800,
    height: 1500,
    alt: "A drawer of folders with tabs for commercial registration, National Address, zakat and tax, social insurance and visas",
  },
  seal: {
    width: 1500,
    height: 1500,
    alt: "A hand press beside a sheet of paper embossed with the Dar El Wasl mark",
  },
  stone: { width: 1500, height: 1500, alt: "The Dar El Wasl mark standing in sunlit limestone" },
  key: { width: 1500, height: 1500, alt: "Two house keys on a ring with a navy Dar El Wasl fob" },
  books: {
    width: 1800,
    height: 1500,
    alt: "Five printed Dar El Wasl guides on company setup, ownership, legal form, attestation and MISA registration",
  },
} satisfies Record<string, ArtInfo>;

export type PhotoName = keyof typeof photos;
export type ArtName = keyof typeof art;
export type PictureName = PhotoName | ArtName;

export const isPhoto = (name: PictureName): name is PhotoName => name in photos;
export const picture = (name: PictureName): ArtInfo => (isPhoto(name) ? photos[name] : art[name]);

/** The picture that opens each guide and stands for it in lists. */
const GUIDE_PICTURE: Record<string, { name: PictureName; focus?: string }> = {
  "company-setup-saudi-arabia": { name: "doors", focus: "50% 60%" },
  "foreign-ownership-saudi-arabia": { name: "kafd-night", focus: "62% 40%" },
  "llc-vs-branch-saudi-arabia": { name: "books", focus: "0% 40%" },
  "document-attestation-saudi-arabia": { name: "seal", focus: "50% 60%" },
  "misa-investment-registration": { name: "hero-m", focus: "40% 40%" },
  "commercial-registration-saudi-arabia": { name: "folders", focus: "0% 45%" },
  "saudi-government-portals": { name: "cards", focus: "46% 50%" },
};

export const guidePicture = (slug: string) => GUIDE_PICTURE[slug] ?? { name: "books" as const };
