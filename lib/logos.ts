/**
 * Official logos of the Saudi authorities and platforms Dar El Wasl files with.
 * Shown only to identify them, always next to the independence line. Each file
 * comes from the authority's own website (retrieved 17 December 2026); the only
 * changes are a viewBox tightened to the drawing (SVG) or transparent margins
 * trimmed and the image scaled to 160px high (PNG). Credited on the About page.
 */
export type LogoId =
  | "misa"
  | "zatca"
  | "qiwa"
  | "muqeem"
  | "spl"
  | "balady"
  | "hrsd"
  | "absher-business"
  | "jawazat"
  | "saip";

export interface LogoAsset {
  id: LogoId;
  /** The authority or platform, as a visitor would name it. */
  name: string;
  file: string;
  width: number;
  height: number;
  source: string;
  publisher: string;
  /** Extra size for marks that read faint at the shared height (fine linework, little ink). */
  boost?: number;
}

export const logos: Record<LogoId, LogoAsset> = {
  misa: {
    id: "misa",
    name: "Ministry of Investment (MISA)",
    file: "misa.svg",
    width: 767.55,
    height: 230.05,
    source: "https://misa.gov.sa/app/uploads/2023/11/Ministry_of_Investment_Logo-Dark.svg",
    publisher: "Ministry of Investment, misa.gov.sa",
  },
  zatca: {
    id: "zatca",
    name: "Zakat, Tax and Customs Authority (ZATCA)",
    file: "zatca.svg",
    width: 209.62,
    height: 50.11,
    source: "https://zatca.gov.sa/_layouts/15/zatca/Design/images/ZATCA-logo.svg",
    publisher: "Zakat, Tax and Customs Authority, zatca.gov.sa",
  },
  qiwa: {
    id: "qiwa",
    name: "Qiwa",
    file: "qiwa.png",
    width: 181,
    height: 160,
    source: "https://www.hrsd.gov.sa/sites/default/files/2023-01/%D8%B4%D8%B9%D8%A7%D8%B1%20%D9%82%D9%88%D9%89.png",
    publisher: "Ministry of Human Resources and Social Development, hrsd.gov.sa",
  },
  muqeem: {
    id: "muqeem",
    name: "Muqeem",
    file: "muqeem.svg",
    width: 237.13,
    height: 130.24,
    source: "https://muqeem.sa/content/images/Xmuqeem.svg",
    publisher: "Muqeem, muqeem.sa",
  },
  spl: {
    id: "spl",
    name: "SPL, National Address",
    file: "spl.svg",
    width: 75.33,
    height: 43.79,
    source: "https://splonline.com.sa/media/2423/logospl.svg",
    publisher: "Saudi Post (SPL), splonline.com.sa",
  },
  balady: {
    id: "balady",
    name: "Balady",
    file: "balady.svg",
    width: 389.31,
    height: 179.67,
    source: "https://balady.gov.sa/themes/custom/balady_new/logo.svg",
    publisher: "Ministry of Municipalities and Housing, balady.gov.sa",
  },
  hrsd: {
    id: "hrsd",
    name: "Ministry of Human Resources and Social Development (HRSD)",
    file: "hrsd.svg",
    width: 222.36,
    height: 71.24,
    source: "https://www.hrsd.gov.sa/themes/custom/hrsd_saud/logo.svg",
    publisher: "Ministry of Human Resources and Social Development, hrsd.gov.sa",
  },
  "absher-business": {
    id: "absher-business",
    name: "Absher Business",
    file: "absher-business.png",
    width: 222,
    height: 160,
    source: "https://muqeem.sa/content/images/absherX3.png",
    // Taken from Muqeem, the Passports directorate's own residency platform, where it is published.
    publisher: "Muqeem, muqeem.sa",
    boost: 1.15,
  },
  jawazat: {
    id: "jawazat",
    name: "General Directorate of Passports (Jawazat)",
    file: "jawazat.png",
    width: 143,
    height: 160,
    source: "https://muqeem.sa/content/images/jawazatX.png",
    // Taken from Muqeem, the Passports directorate's own residency platform, where it is published.
    publisher: "Muqeem, muqeem.sa",
    boost: 1.15,
  },
  saip: {
    id: "saip",
    name: "Saudi Authority for Intellectual Property (SAIP)",
    file: "saip.svg",
    width: 157.08,
    height: 39.69,
    source: "https://www.saip.gov.sa/images/saip-logo-color.svg",
    publisher: "Saudi Authority for Intellectual Property, saip.gov.sa",
  },
};

/** The order of the band under the home hero: the first filings first. */
export const bandOrder: LogoId[] = [
  "misa",
  "zatca",
  "qiwa",
  "muqeem",
  "spl",
  "balady",
  "hrsd",
  "absher-business",
  "jawazat",
  "saip",
];

/**
 * Wide wordmarks read larger than square marks at the same height, so each logo
 * gets a height factor from its aspect ratio (clamped), for an even optical size.
 */
export function opticalScale(l: LogoAsset): number {
  const aspect = l.width / l.height;
  return Math.min(1, Math.max(0.66, Math.pow(aspect, -0.28))) * (l.boost ?? 1);
}

/** Lockups wider than about 3:1 carry small lettering, so they are sized by width instead of height. */
export function isWide(l: LogoAsset): boolean {
  return l.width / l.height > 2.8;
}

export const independenceLine =
  "Logos identify the authorities and platforms involved. Dar El Wasl is an independent consultancy, not affiliated with or endorsed by any of them.";

/** Logos for a step of a route, where the authority's own logo is on file. */
export const stepLogos: Partial<Record<string, LogoId[]>> = {
  investment: ["misa"],
  activation: ["spl", "zatca", "qiwa", "muqeem"],
};

/** Logos for a line of the activation or PRO/GRO checklists, matched on the words it uses. */
export function logosForText(text: string): LogoId[] {
  const t = text.toLowerCase();
  if (t.includes("national address")) return ["spl"];
  if (t.includes("zatca")) return ["zatca"];
  if (t.includes("portal")) return ["qiwa", "muqeem", "absher-business", "balady"];
  return [];
}
