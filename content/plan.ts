import {
  apostilleText,
  chambersRegs,
  crLaw,
  gosiRegs,
  hcchStatus,
  investmentRegs,
  kpmgVisaCaps,
  misaFaq,
  misaGuide,
  municipalRegs,
  samaAccounts,
  samaForeignOwned,
  splBusiness,
  zatcaZakatReg,
} from "./guide-sources";

/** The questions of the setup plan, its countries and its sources. What follows from the answers is in lib/plan.ts. */

export const OWNERS = [
  { id: "company", label: "My company abroad" },
  { id: "gcc", label: "Gulf citizens only" },
  { id: "startup", label: "Me, a startup founder" },
  { id: "residency", label: "Me, with Premium Residency" },
  { id: "none", label: "None of these" },
] as const;

export const MOVES = [
  { id: "nobody", label: "Nobody yet" },
  { id: "manager", label: "The manager" },
  { id: "staff", label: "Staff" },
  { id: "both", label: "The manager and staff" },
] as const;

/** What to say before the facts, for owners and activities where the rest would mislead without it. */
export const FIRST = [
  {
    activity: "trading",
    owners: ["company"],
    text: "Without a Saudi partner the company also promises to invest at least SAR 300 million over five years, or SAR 200 million if it also manufactures, does research or runs a logistics centre here. The SAR 30 million of capital counts towards it.",
  },
  {
    activity: "trading",
    owners: ["residency"],
    text: "To own a trading company alone, MISA asks for a group that already works in three markets, and for large investments over five years. One person cannot show that, so plan with a Saudi partner who holds at least 25%. We ask MISA before you decide.",
  },
  {
    activity: "professional",
    owners: ["company", "residency"],
    text: "MISA’s guide has a fully foreign route for engineering only. For law, accounting or management consulting, plan with a Saudi partner who is licensed in the same field.",
  },
] as const;

export interface Country {
  id: string;
  name: string;
  /** The name inside a sentence, where it takes an article: "the UK". */
  as?: string;
  /** True: in the Apostille Convention. A date: from that day on. False: through the Saudi embassy. */
  apostille: boolean | string;
}

/**
 * Where the owner's papers come from. Taken from the status table of the Apostille Convention, checked on
 * 27 December 2026. Countries we could not place are left to "Another country".
 */
export const COUNTRIES: Country[] = [
  { id: "dz", name: "Algeria", apostille: true },
  { id: "au", name: "Australia", apostille: true },
  { id: "at", name: "Austria", apostille: true },
  { id: "az", name: "Azerbaijan", apostille: true },
  { id: "bh", name: "Bahrain", apostille: true },
  { id: "bd", name: "Bangladesh", apostille: true },
  { id: "be", name: "Belgium", apostille: true },
  { id: "br", name: "Brazil", apostille: true },
  { id: "bg", name: "Bulgaria", apostille: true },
  { id: "ca", name: "Canada", apostille: true },
  { id: "cn", name: "China", apostille: true },
  { id: "cy", name: "Cyprus", apostille: true },
  { id: "cz", name: "Czechia", apostille: true },
  { id: "dk", name: "Denmark", apostille: true },
  { id: "eg", name: "Egypt", apostille: false },
  { id: "et", name: "Ethiopia", apostille: false },
  { id: "fi", name: "Finland", apostille: true },
  { id: "fr", name: "France", apostille: true },
  { id: "ge", name: "Georgia", apostille: true },
  { id: "de", name: "Germany", apostille: true },
  { id: "gh", name: "Ghana", apostille: false },
  { id: "gr", name: "Greece", apostille: true },
  { id: "hu", name: "Hungary", apostille: true },
  { id: "in", name: "India", apostille: true },
  { id: "id", name: "Indonesia", apostille: true },
  { id: "iq", name: "Iraq", apostille: false },
  { id: "ie", name: "Ireland", apostille: true },
  { id: "it", name: "Italy", apostille: true },
  { id: "jp", name: "Japan", apostille: true },
  { id: "jo", name: "Jordan", apostille: false },
  { id: "kz", name: "Kazakhstan", apostille: true },
  { id: "ke", name: "Kenya", apostille: false },
  { id: "kw", name: "Kuwait", apostille: false },
  { id: "lb", name: "Lebanon", apostille: false },
  { id: "lu", name: "Luxembourg", apostille: true },
  { id: "my", name: "Malaysia", apostille: false },
  { id: "mt", name: "Malta", apostille: true },
  { id: "mx", name: "Mexico", apostille: true },
  { id: "ma", name: "Morocco", apostille: true },
  { id: "np", name: "Nepal", apostille: false },
  { id: "nl", name: "Netherlands", as: "the Netherlands", apostille: true },
  { id: "nz", name: "New Zealand", apostille: true },
  { id: "ng", name: "Nigeria", apostille: false },
  { id: "no", name: "Norway", apostille: true },
  { id: "om", name: "Oman", apostille: true },
  { id: "pk", name: "Pakistan", apostille: true },
  { id: "ph", name: "Philippines", as: "the Philippines", apostille: true },
  { id: "pl", name: "Poland", apostille: true },
  { id: "pt", name: "Portugal", apostille: true },
  { id: "qa", name: "Qatar", apostille: false },
  { id: "ro", name: "Romania", apostille: true },
  { id: "ru", name: "Russia", apostille: true },
  { id: "sn", name: "Senegal", apostille: true },
  { id: "rs", name: "Serbia", apostille: true },
  { id: "sg", name: "Singapore", apostille: true },
  { id: "za", name: "South Africa", apostille: true },
  { id: "kr", name: "South Korea", apostille: true },
  { id: "es", name: "Spain", apostille: true },
  { id: "lk", name: "Sri Lanka", apostille: false },
  { id: "se", name: "Sweden", apostille: true },
  { id: "ch", name: "Switzerland", apostille: true },
  { id: "tz", name: "Tanzania", apostille: false },
  { id: "th", name: "Thailand", apostille: "2027-02-28" },
  { id: "tn", name: "Tunisia", apostille: true },
  { id: "tr", name: "Türkiye", apostille: true },
  { id: "ug", name: "Uganda", apostille: false },
  { id: "ua", name: "Ukraine", apostille: true },
  { id: "ae", name: "United Arab Emirates", as: "the Emirates", apostille: false },
  { id: "gb", name: "United Kingdom", as: "the United Kingdom", apostille: true },
  { id: "us", name: "United States", as: "the United States", apostille: true },
  { id: "uz", name: "Uzbekistan", apostille: true },
  { id: "vn", name: "Viet Nam", apostille: true },
];

/** The day the rules behind the plan were last checked against these sources. */
export const planReviewed = "2026-12-27";
export const planSources = [
  misaGuide,
  misaFaq,
  investmentRegs,
  crLaw,
  hcchStatus,
  apostilleText,
  splBusiness,
  zatcaZakatReg,
  municipalRegs,
  chambersRegs,
  samaAccounts,
  samaForeignOwned,
  gosiRegs,
  kpmgVisaCaps,
];
