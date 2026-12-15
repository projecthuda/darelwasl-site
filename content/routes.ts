import type { SetupRoute, Station } from "./types";

/**
 * Stations on the setup network. Shared stations (first call, checklist,
 * commercial registration, activation, bank, open) are interchanges.
 * Wording comes from Dar El Wasl's own service copy.
 */
export const stations: Record<string, Station> = {
  "first-call": {
    id: "first-call",
    name: "First call",
    detail:
      "A 15 to 30 minute consultation. We confirm your activities, your ownership and the route that fits.",
  },
  checklist: {
    id: "checklist",
    name: "Requirements\nchecklist",
    detail:
      "A written list of the documents and steps for your case, before you spend time or money.",
  },
  documents: {
    id: "documents",
    name: "Documents\nattested",
    detail:
      "Corporate and personal documents attested, legalised and translated into Arabic where required.",
  },
  investment: {
    id: "investment",
    name: "Investment\nregistration",
    detail:
      "Registration of the foreign investment with the Ministry of Investment (MISA), with submissions prepared step by step.",
  },
  "startup-docs": {
    id: "startup-docs",
    name: "Supporting\ndocuments",
    detail:
      "Your business model and the supporting documentation the entrepreneur option asks for.",
  },
  "entrepreneur-reg": {
    id: "entrepreneur-reg",
    name: "Entrepreneur\nregistration",
    detail: "Submission under the entrepreneur option, with the supporting documents in place.",
  },
  cr: {
    id: "cr",
    name: "Commercial\nregistration",
    detail:
      "Company formation and licensing, ending with your commercial registration (CR).",
  },
  activation: {
    id: "activation",
    name: "Activation",
    detail:
      "National Address, ZATCA, GOSI, Chamber of Commerce and government portals, set up in the right order.",
  },
  bank: {
    id: "bank",
    name: "Bank and\ninvoicing",
    detail: "Banking and invoicing readiness, so you can trade and get paid.",
  },
  open: {
    id: "open",
    name: "Open for\nbusiness",
    detail:
      "Your company is operational. Ongoing PRO/GRO support picks up from here if you want it.",
  },
};

export const routes: SetupRoute[] = [
  {
    slug: "foreign-investors",
    line: "Foreign investor",
    color: "blue",
    title: "Foreign investor company setup in Saudi Arabia",
    summary:
      "For overseas founders and international companies that want a compliant Saudi company under the MISA (general investment) route, plus a clear plan to become operational.",
    stations: [
      "first-call",
      "checklist",
      "documents",
      "investment",
      "cr",
      "activation",
      "bank",
      "open",
    ],
    forWho: [
      "Overseas founders setting up their first Saudi company",
      "Foreign companies expanding into the Kingdom",
      "Investors who want 100% ownership where the activity allows it",
    ],
    needFromYou: [
      "A short description of your activities",
      "Ownership: individual, parent company or shareholders",
      "Nationality and residency of the owners",
      "Preferred structure (company or branch), if you have one",
      "Target start month",
      "The documents you already have",
    ],
    youGet: [
      "The right route confirmed for your activities and ownership",
      "A written requirements checklist you can review",
      "An activation plan for registrations, portals and address",
      "Optional ongoing PRO/GRO support after setup",
    ],
    notes: [
      "100% foreign ownership is possible in many activities, but some activities are restricted or have conditions. We confirm yours before execution.",
      "Most of the process can be prepared remotely. Some steps may need you in person, depending on your case.",
    ],
    registration: "Investment registration with MISA, then commercial registration",
    seo: {
      title: "Foreign Investor Setup in Saudi Arabia (MISA)",
      description:
        "Set up a foreign-owned company in Saudi Arabia under the MISA route: written checklist, attestation, investment registration, CR and activation.",
    },
    whatsappIntro:
      "Hello Dar El Wasl, I want to set up a company in Saudi Arabia as a foreign investor.",
  },
  {
    slug: "entrepreneur",
    line: "Entrepreneur",
    color: "orange",
    title: "Entrepreneur company setup in Saudi Arabia",
    summary:
      "For founder-led startups using the entrepreneur option, with the right supporting documents prepared and a structured path to activation.",
    stations: [
      "first-call",
      "checklist",
      "startup-docs",
      "entrepreneur-reg",
      "cr",
      "activation",
      "bank",
      "open",
    ],
    forWho: [
      "Founders and startups using an entrepreneur option",
      "Teams that want structured activation without surprises",
      "Companies that need to move fast and stay compliant",
    ],
    needFromYou: [
      "A short description of your activities",
      "Ownership and shareholders",
      "Your business model or product, at a high level",
      "The documents you already have",
    ],
    youGet: [
      "A written requirements checklist",
      "A clear view of route fit and the supporting documents needed",
      "Calm, documented coordination of every step",
      "Optional ongoing PRO/GRO support after setup",
    ],
    notes: [
      "Eligibility for the entrepreneur option depends on your activity and documents. We confirm fit at the first call.",
    ],
    registration: "Entrepreneur registration, then commercial registration",
    seo: {
      title: "Startup & Entrepreneur Setup in Saudi Arabia",
      description:
        "Set up your startup in Saudi Arabia under the entrepreneur option: route fit, supporting documents, registration, CR and activation.",
    },
    whatsappIntro:
      "Hello Dar El Wasl, I want to set up my startup in Saudi Arabia on the entrepreneur route.",
  },
  {
    slug: "gcc",
    line: "GCC national",
    color: "green",
    title: "Company setup in Saudi Arabia for GCC nationals",
    summary:
      "For GCC nationals who want to formalise a Saudi entity quickly. The route skips the foreign investment stops and goes straight to formation.",
    stations: ["first-call", "checklist", "cr", "activation", "bank", "open"],
    forWho: [
      "GCC nationals formalising a Saudi entity",
      "Founders who want a fast path with structured activation",
      "Setups that need PRO/GRO continuity after formation",
    ],
    needFromYou: [
      "A short description of your activities",
      "Ownership and partners",
      "Document readiness: ready or in progress",
      "Contact details and preferred language",
    ],
    youGet: [
      "A written requirements checklist",
      "Formation and licensing prepared step by step",
      "Coordination of portals and registrations",
      "Optional ongoing PRO/GRO support",
    ],
    notes: [
      "Requirements still depend on the activity. We confirm them at the first call.",
    ],
    registration: "Commercial registration directly",
    seo: {
      title: "GCC National Company Setup in Saudi Arabia",
      description:
        "Company setup in Saudi Arabia for GCC nationals: requirements checklist, formation and CR, activation and portals. A shorter route, handled stop by stop.",
    },
    whatsappIntro:
      "Hello Dar El Wasl, I am a GCC national and want to set up a company in Saudi Arabia.",
  },
];
