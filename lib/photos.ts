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
    height: 1651,
    alt: "Towers of the King Abdullah Financial District lit up at night in Riyadh",
    place: "King Abdullah Financial District, Riyadh, at night",
    credit: {
      title: "KAFD 6",
      author: "Kolaiel",
      licence: "CC0 1.0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:KAFD_6.jpg",
      changes: "Resized, cropped and colour graded; a bank sign retouched out.",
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
      changes: "Resized, cropped and colour graded. The adapted image is shared under the same licence.",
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
      changes: "Resized and colour graded; bank signs retouched out.",
    },
  },
} satisfies Record<string, PhotoInfo>;

/** Every guide has its own printed cover, rendered to one size. */
const cover = { width: 1200, height: 1000 };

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
  "guide-setup": { ...cover, alt: "The printed guide How to set up a company in Saudi Arabia, on a setup checklist" },
  "guide-ownership": { ...cover, alt: "The printed guide Can a foreigner own 100% of a company?, on blue card" },
  "guide-legal-form": {
    ...cover,
    alt: "The printed guide LLC or branch, with two cards, LLC and Branch, whose boxes are still open",
  },
  "guide-attestation": { ...cover, alt: "The printed guide Document attestation, beside a letter" },
  "guide-misa": { ...cover, alt: "The printed guide MISA investment registration, beside a letter" },
  "guide-cr": { ...cover, alt: "The printed guide Commercial registration, on a setup checklist" },
  "guide-portals": { ...cover, alt: "The printed guide Government portals, beside a letter" },
} satisfies Record<string, ArtInfo>;

export type PhotoName = keyof typeof photos;
export type ArtName = keyof typeof art;
export type PictureName = PhotoName | ArtName;

export const isPhoto = (name: PictureName): name is PhotoName => name in photos;
export const picture = (name: PictureName): ArtInfo => (isPhoto(name) ? photos[name] : art[name]);

/** Pictures whose background is the night field, so a page top can let them run into it without an edge. */
const NIGHT = new Set<PictureName>(["hero-d", "hero-m", "folders", "books", "guide-legal-form", "guide-misa"]);
export const onNight = (name: PictureName) => NIGHT.has(name);

/** Each guide is a printed booklet; its cover opens the page and stands for it in lists. */
const GUIDE_PICTURE: Record<string, { name: PictureName; focus?: string }> = {
  "company-setup-saudi-arabia": { name: "guide-setup", focus: "80% 50%" },
  "foreign-ownership-saudi-arabia": { name: "guide-ownership", focus: "60% 50%" },
  "llc-vs-branch-saudi-arabia": { name: "guide-legal-form" },
  "document-attestation-saudi-arabia": { name: "guide-attestation", focus: "25% 50%" },
  "misa-investment-registration": { name: "guide-misa" },
  "commercial-registration-saudi-arabia": { name: "guide-cr", focus: "80% 50%" },
  "saudi-government-portals": { name: "guide-portals", focus: "80% 50%" },
};

export const guidePicture = (slug: string) => GUIDE_PICTURE[slug] ?? { name: "books" as const };
