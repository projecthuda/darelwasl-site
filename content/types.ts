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
  /** The Arabic term on the official paperwork, where the step has one. */
  termAr?: string;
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
  /** The kind of owner in one line, for the cards and the comparison. */
  who: string;
  needFromYou: string[];
  /** Plain-language name for the key registration on this route. */
  registration: string;
  seo: { title: string; description: string };
  /** The first line of the WhatsApp message for this route. */
  whatsappIntro: string;
  /** Slugs of the guides that explain this route's steps. */
  guides: string[];
  /** What only this route needs explaining: conditions, a comparison, what to settle first. */
  parts: PagePart[];
  /** Questions about this route. The general ones are on the FAQ page. */
  faqs: Faq[];
  reviewed: string;
  sources: GuideSource[];
}

export interface Step {
  title: string;
  detail: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Testimonial {
  /** The client's own words, unedited. */
  quote: string;
  /** One sentence of the quote, exactly as it stands there. It is set in stronger ink for people who skim. */
  key: string;
  name: string;
  country: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface MenuItem extends NavItem {
  detail?: string;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

/** One menu in the header: its button, its columns of links and the link that closes it. */
export interface HeaderMenu {
  id: string;
  label: string;
  groups: MenuGroup[];
  all?: NavItem;
}

/** A client whose logo is on the site. The file is in public/clients, its original in assets/clients. */
export interface Client {
  name: string;
  file: string;
  width: number;
  height: number;
  /** Optical size: 1 is the common size; a tall or busy mark takes a little more. */
  scale?: number;
}

/** The office, shown once there is an address to give. */
export interface Office {
  address: string;
  /** A Google Maps link to the office. */
  map?: string;
  hours?: string;
}

/** A person on the team, shown on About. */
export interface Person {
  name: string;
  role: string;
  /** Languages, spelled out: "English and Arabic". */
  languages?: string;
  /** A picture in public/team. */
  photo?: string;
}

/**
 * A licence type or an industry, with its own page under /saudi/licences.
 * Paragraph text may carry links written as [label](href).
 */
export interface Activity {
  slug: string;
  kind: "licence" | "industry";
  /** The name in menus and lists: "Trading". */
  name: string;
  /** What the client sets up, for headings and messages: "a trading company". */
  what: string;
  /** A few words under the name: "Wholesale, retail, import and export". */
  line: string;
  /** The H1. */
  title: string;
  seo: { title: string; description: string; primaryKeyword: string };
  /** The answer, first. */
  answer: string;
  /** Four facts for the panel at the top of the page. */
  glance: { label: string; value: string }[];
  /** What the activity covers. */
  covers: string[];
  /** Foreign ownership and capital: short paragraphs. */
  ownership: string[];
  /** Who has to approve it, and what for. */
  approvals: { who: string; what: string; logo?: import("@/lib/logos").LogoId }[];
  /** What to have ready. */
  prepare: Prepare[];
  /** What usually holds it up. */
  delays: string[];
  faqs: Faq[];
  /** Slugs of the guides that go deeper. */
  guides: string[];
  /** Slugs of the neighbouring pages. */
  related: string[];
  sources: GuideSource[];
  /** ISO date the page was last checked against its sources. */
  reviewed: string;
}

/**
 * Something to have ready for an activity. `plan` says how "Papers you need" (lib/plan.ts) treats it: only for foreign
 * owners, only when a company abroad owns it, or covered already by the papers every plan asks for.
 */
export type Prepare = string | { text: string; plan: "foreign" | "company" | "covered" };

/** One line of the "what's included" table. */
export interface IncludedRow {
  text: string;
  /** Only where the case needs it. */
  note?: string;
}

export interface IncludedGroup {
  title: string;
  /** The first column of the table that includes this group; every column after it does too. */
  from: 0 | 1 | 2;
  rows: IncludedRow[];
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

/**
 * A guide: a long-form, sourced explainer. Paragraph text may carry links written
 * as [label](href); internal hrefs start with "/", external ones with "https://".
 */
export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "steps"; items: { title: string; detail: string }[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "note"; title: string; text: string }
  /** Ruled lines: a name on one side and what it means on the other; logos name the office behind it. */
  | { type: "rows"; items: { name: string; text: string; logos?: import("@/lib/logos").LogoId[] }[] }
  /** Two or three coloured bands with a large figure each, to compare amounts or outcomes. */
  | { type: "bands"; items: { label: string; figure: string; text: string }[] }
  /** Example wording on a sheet of paper; ==words== are highlighted. */
  | { type: "sample"; label: string; text: string }
  /** A ruled checklist with open boxes, for what the reader has to do; logos name the platform a row happens on. */
  | { type: "checklist"; items: { text: string; logos?: import("@/lib/logos").LogoId[] }[] };

export interface GuideSection {
  /** Anchor id, used by the contents list. */
  id: string;
  title: string;
  /** A stage number, shown in a blue square before the title (the pillar guide's stages). */
  step?: number;
  blocks: GuideBlock[];
}

export interface GuideSource {
  title: string;
  publisher: string;
  url: string;
}

export interface Guide {
  slug: string;
  /** The H1. */
  title: string;
  /** Short label for menus, lists and breadcrumbs. */
  short: string;
  seo: { title: string; description: string; primaryKeyword: string };
  /** One short line under the name, in lists of guides. */
  teaser: string;
  /** The answer, first: two or three short sentences under the title. */
  answer: string;
  /** The one figure or fact to take away, set large beside the answer. */
  remember: { figure: string; text: string };
  /** ISO date the guide was last checked against its sources. */
  reviewed: string;
  published: string;
  sections: GuideSection[];
  faqs: Faq[];
  sources: GuideSource[];
  related: string[];
}

/** One part of a service or route page. Each part is its own section, on its own background. */
export type PagePart =
  /** What the work covers: a heading and a sentence or two each. */
  | { type: "grid"; title: string; lede?: string; items: { title: string; detail: string }[] }
  /** Ruled lines: the name on one side, what it means on the other. */
  | { type: "lines"; title: string; lede?: string; items: { title: string; detail: string }[] }
  | { type: "steps"; title: string; note?: string; items: { title: string; detail: string }[] }
  /** Two lists side by side. `open` draws boxes for things the reader still has to bring. */
  | { type: "pair"; lists: [PartList, PartList] }
  | { type: "text"; title: string; text: string[] }
  | { type: "table"; title: string; lede?: string; caption: string; head: string[]; rows: string[][]; note?: string }
  | { type: "logos"; title: string; ids: import("@/lib/logos").LogoId[] };

export type PartList = { title: string; items: string[]; open?: boolean };

export interface ServicePage {
  slug: string;
  /** The name in menus, breadcrumbs and links. */
  name: string;
  /** A few words under the name in the menu and on the home page. */
  detail: string;
  /** Page H1. */
  title: string;
  /** What we do and for whom, in the first two sentences. */
  lede: string;
  seo: { title: string; description: string };
  /** For search engines: the kind of service. */
  kind: string;
  /** The first line of the WhatsApp message. */
  ask: string;
  parts: PagePart[];
  faqs: Faq[];
  guides: string[];
  cta: { heading: string; body: string };
  reviewed: string;
  sources: GuideSource[];
}
