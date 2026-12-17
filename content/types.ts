/**
 * Content model. Everything a CMS would own lives behind these types.
 * Pages read content only through lib/content.ts, so swapping these files
 * for a headless CMS (Sanity, Payload, Strapi...) changes one module.
 */

export type Locale = "en";

export type LineColor = "blue" | "orange" | "green" | "purple";

export interface Business {
  name: string;
  alternateNames: string[];
  description: string;
  url: string;
  phoneE164: string; // +966579373003
  phoneDisplay: string; // +966 57 937 3003
  whatsappNumber: string; // digits only, for wa.me
  email: string;
  city: string;
  region: string;
  countryCode: string;
  countryName: string;
  areaServed: string;
  languages: { code: string; name: string }[];
  disclaimer: string;
}

export interface Station {
  id: string;
  /** The step's name. A \n marks where a short label may break onto two lines. */
  name: string;
  /** A few words under the name in the route comparison table. */
  summary: string;
  /** One sentence: what happens at this step. */
  detail: string;
}

export interface SetupRoute {
  slug: "foreign-investors" | "entrepreneur" | "gcc";
  /** Short route name, e.g. "Foreign investor". */
  line: string;
  color: Exclude<LineColor, "purple">;
  /** Page H1. */
  title: string;
  /** Answer-first summary: who it is for and what it gets you. */
  summary: string;
  stations: string[];
  forWho: string[];
  needFromYou: string[];
  youGet: string[];
  notes: string[];
  /** Plain-language name for the key registration on this route. */
  registration: string;
  seo: { title: string; description: string };
  /** The first line of the WhatsApp message for this route. */
  whatsappIntro: string;
}

export interface ServiceArea {
  title: string;
  detail: string;
}

export interface Step {
  title: string;
  detail: string;
}

export interface ConnectingService {
  id: string;
  title: string;
  summary: string;
  points: string[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  /** Where the quote comes from, e.g. "Google review". */
  source: string;
  /** The route the client took, drawn as a roundel beside the name. */
  line?: Exclude<LineColor, "purple">;
  /** A placeholder written for the preview. Never shown on the live site. */
  sample?: boolean;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface MenuItem extends NavItem {
  detail: string;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

/** A government body we file with. Its logo, when shown, only identifies it: never a claim of partnership. */
export interface Authority {
  name: string;
  nameAr: string;
  short?: string;
  what: string;
  /** Its official logo, when one is on file in lib/logos.ts. */
  logo?: import("@/lib/logos").LogoId;
}
