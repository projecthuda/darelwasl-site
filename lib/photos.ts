/**
 * Pictures. Two kinds: `photos` are photographs of Jeddah, crops of three pictures
 * taken from the International Space Station, each with its source and licence; `art` is the firm's own still-life series, rendered for this site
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

/** Every guide has its own printed cover, rendered to one size. */
const cover = { width: 1200, height: 1000 };

export const art = {
  books: {
    width: 1800,
    height: 1500,
    alt: "Five printed Wasl Arabia guides on company setup, ownership, legal form, attestation and MISA registration",
  },
  booklet: {
    width: 1800,
    height: 1500,
    alt: "Two pages of the booklet Opening a company in Jeddah: the cover and a page that compares three pump companies",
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
  "guide-pakistan": { ...cover, alt: "The printed guide From Pakistan to Saudi Arabia, beside a letter" },
  "guide-india": { ...cover, alt: "The printed guide From India to Saudi Arabia, on a setup checklist" },
  "guide-investor-visa": { ...cover, alt: "The printed guide Investor visa and iqama, beside a letter" },
  "guide-premium-residency": { ...cover, alt: "The printed guide Premium Residency, beside a letter" },
  "guide-trademark": {
    ...cover,
    alt: "The printed guide Trademark registration, beside the Wasl Arabia mark in steel",
  },
  "guide-rhq": { ...cover, alt: "The printed guide Regional headquarters, on a setup checklist" },
  "guide-vat": { ...cover, alt: "The printed guide VAT registration, beside a letter" },
  "guide-tax": { ...cover, alt: "The printed guide Company tax and zakat, on a setup checklist" },
  "guide-bank": { ...cover, alt: "The printed guide Company bank account, beside a letter" },
  "guide-gosi": { ...cover, alt: "The printed guide GOSI: social insurance, beside a letter" },
  "guide-qiwa": { ...cover, alt: "The printed guide Qiwa for employers, beside the Wasl Arabia mark in steel" },
  "guide-saudization": { ...cover, alt: "The printed guide Saudization and Nitaqat, on a setup checklist" },
  "guide-work-visa": { ...cover, alt: "The printed guide Work visas, beside a letter" },
  "guide-iqama": { ...cover, alt: "The printed guide The iqama, for employers, beside a letter" },
  "guide-renewals": { ...cover, alt: "The printed guide Renewals, month by month, on a setup checklist" },
  "guide-municipal": { ...cover, alt: "The printed guide The Balady licence, beside a letter" },
  "guide-closing": { ...cover, alt: "The printed guide Closing a company, beside a letter" },
  "guide-uae": { ...cover, alt: "The printed guide From the UAE to Saudi Arabia, on a setup checklist" },
} satisfies Record<string, ArtInfo>;

export type PhotoName = keyof typeof photos;
export type ArtName = keyof typeof art;
export type PictureName = PhotoName | ArtName;

export const isPhoto = (name: PictureName): name is PhotoName => name in photos;
export const picture = (name: PictureName): ArtInfo => (isPhoto(name) ? photos[name] : art[name]);

/** Each guide is a printed booklet; its cover opens the page and stands for it in lists. */
const GUIDE_PICTURE: Record<string, { name: PictureName; focus?: string }> = {
  "company-setup-saudi-arabia": { name: "guide-setup", focus: "80% 50%" },
  "foreign-ownership-saudi-arabia": { name: "guide-ownership", focus: "60% 50%" },
  "llc-vs-branch-saudi-arabia": { name: "guide-legal-form" },
  "document-attestation-saudi-arabia": { name: "guide-attestation", focus: "25% 50%" },
  "misa-investment-registration": { name: "guide-misa" },
  "commercial-registration-saudi-arabia": { name: "guide-cr", focus: "80% 50%" },
  "saudi-government-portals": { name: "guide-portals", focus: "80% 50%" },
  "start-business-saudi-arabia-from-pakistan": { name: "guide-pakistan", focus: "25% 50%" },
  "start-business-saudi-arabia-from-india": { name: "guide-india", focus: "75% 50%" },
  "investor-visa-saudi-arabia": { name: "guide-investor-visa", focus: "75% 50%" },
  "premium-residency-saudi-arabia": { name: "guide-premium-residency", focus: "25% 50%" },
  "trademark-registration-saudi-arabia": { name: "guide-trademark" },
  "regional-headquarters-saudi-arabia": { name: "guide-rhq", focus: "75% 50%" },
  "vat-registration-saudi-arabia": { name: "guide-vat", focus: "25% 50%" },
  "corporate-tax-zakat-saudi-arabia": { name: "guide-tax", focus: "75% 50%" },
  "business-bank-account-saudi-arabia": { name: "guide-bank", focus: "35% 50%" },
  "gosi-registration-saudi-arabia": { name: "guide-gosi", focus: "75% 50%" },
  "qiwa-saudi-arabia": { name: "guide-qiwa", focus: "50% 50%" },
  "saudization-nitaqat-saudi-arabia": { name: "guide-saudization", focus: "65% 50%" },
  "work-visa-saudi-arabia": { name: "guide-work-visa", focus: "25% 50%" },
  "iqama-renewal-employers-saudi-arabia": { name: "guide-iqama", focus: "35% 50%" },
  "company-renewal-calendar-saudi-arabia": { name: "guide-renewals", focus: "25% 50%" },
  "balady-licence-saudi-arabia": { name: "guide-municipal", focus: "75% 50%" },
  "closing-company-saudi-arabia": { name: "guide-closing", focus: "75% 50%" },
  "start-business-saudi-arabia-from-uae": { name: "guide-uae", focus: "25% 50%" },
  "company-setup-jeddah": { name: "jeddah-port", focus: "45% 60%" },
};

export const guidePicture = (slug: string) => GUIDE_PICTURE[slug] ?? { name: "books" as const };

/** The picture at the top of each service page, and which part of it to keep. */
export const SERVICE_IMAGE: Record<string, [PictureName, string?]> = {
  activation: ["jeddah-night", "50% 55%"],
  "pro-services": ["jeddah-city", "40% 60%"],
  "attestation-translation": ["guide-attestation", "25% 50%"],
  "trademark-registration": ["guide-trademark"],
  "investor-residency": ["guide-premium-residency", "25% 50%"],
};
