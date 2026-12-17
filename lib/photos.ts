/**
 * Photography. Masters live in assets/photos (2560px); scripts/images.mjs
 * builds AVIF and WebP at PHOTO_WIDTHS into public/img. Every photo carries
 * its source and licence so the credits page stays accurate.
 */
export const PHOTO_WIDTHS = [640, 960, 1280, 1920, 2560] as const;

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
  /** The caption line under a poster: where the photo was taken. */
  place: string;
  credit: PhotoCredit;
};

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

export type PhotoName = keyof typeof photos;
