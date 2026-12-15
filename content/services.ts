import type { ConnectingService, ServiceArea, Step } from "./types";

export const activation = {
  lead: "A licence is only the start. Activation makes you operational.",
  intro:
    "Most delays happen after the licence: registrations, address steps, portals and ongoing compliance. We set the sequence and track every step.",
  checklist: [
    "National Address (SPL) and contact details",
    "ZATCA registration for zakat and tax, if applicable",
    "GOSI registration if you have employees",
    "Chamber of Commerce membership, as required",
    "Government portals set up or updated",
    "Banking and invoicing readiness",
    "Reminders for renewals and filings",
  ],
  delays: [
    "An unclear or mismatched activity description",
    "Missing portal access or authorisations",
    "Address or lease steps not done when they are needed",
    "Inconsistent details about ownership or owners",
  ],
  youGet: [
    "A written activation checklist with timing",
    "A clear sequence of steps that reduces delays",
    "Documented execution and confirmations",
    "Optional ongoing PRO/GRO support",
  ],
};

export const proGro = {
  lead: "After opening, the circle line keeps running.",
  intro:
    "Setup ends, but the government work does not. We manage renewals, portal transactions and recurring compliance, and send you a confirmation when each task is done.",
  areas: [
    {
      title: "Renewals",
      detail: "Licence and membership renewals, with deadline reminders.",
    },
    {
      title: "Government portals",
      detail: "Registrations, follow-ups and data updates on the portals you use.",
    },
    {
      title: "Employees and visas",
      detail:
        "Employee registrations, visas, health insurance and other operational requirements, case by case.",
    },
    {
      title: "Company changes",
      detail: "Changes to address, activity or ownership, handled in the right order.",
    },
  ] satisfies ServiceArea[],
  steps: [
    {
      title: "Intake and access",
      detail: "We collect portal accounts, authorisations and the documents we need.",
    },
    {
      title: "Task calendar",
      detail: "Renewals and deadlines go into one calendar, with reminders.",
    },
    {
      title: "Execute and confirm",
      detail: "We carry out each task and share the confirmation and outcome.",
    },
  ] satisfies Step[],
  needFromYou: [
    "Your entity and activities",
    "Contacts and preferred language",
    "Portal access or authorisations, case by case",
    "The scope you want us to manage",
  ],
  note: "PRO/GRO scope varies with activity, size and the portals you use.",
};

export const connectingServices: ConnectingService[] = [
  {
    id: "attestation-translation",
    title: "Attestation and translation",
    summary:
      "Attestation, legalisation and Arabic translation for corporate and personal documents, for setup or any later government step.",
    points: [
      "Corporate documents: certificates of incorporation, board resolutions, powers of attorney",
      "Personal documents for owners and managers",
      "Translation into Arabic where an authority requires it",
    ],
  },
  {
    id: "trademarks",
    title: "Trademark registration",
    summary:
      "Guidance on registering and protecting your trademark in Saudi Arabia, on request.",
    points: [
      "Checking whether your mark and classes are ready to file",
      "Preparing and coordinating the application",
      "Keeping the registration on your renewal calendar",
    ],
  },
  {
    id: "residency",
    title: "Investor and premium residency",
    summary:
      "Investor and premium residency pathways, where they apply to your situation.",
    points: [
      "Checking which pathway fits your case",
      "Preparing the documents each pathway asks for",
      "Coordinating the application alongside your company setup",
    ],
  },
];

export const promises: ServiceArea[] = [
  {
    title: "Written before paid",
    detail:
      "You get a written requirements list before you spend time or money.",
  },
  {
    title: "Next steps, not promises",
    detail:
      "Every stage ends with a clear next step. We do not overpromise on timing.",
  },
  {
    title: "Activation included in the plan",
    detail:
      "The job ends when your company can operate, not when the licence is issued.",
  },
  {
    title: "English, Arabic and Urdu",
    detail:
      "We communicate, and prepare documents, in the language you are comfortable with.",
  },
];

export const howWeWork: Step[] = [
  {
    title: "Consultation",
    detail: "We collect the key inputs and confirm the scope.",
  },
  {
    title: "Requirements checklist",
    detail: "A written list of documents and steps for your case.",
  },
  {
    title: "Execution",
    detail: "We complete the steps and hand you a practical readiness pack.",
  },
];

export const intake = [
  "Your activities, in one to three lines",
  "Ownership: individual, company or shareholders",
  "Nationality and residency of the owners",
  "The documents you already have",
  "Your preferred language: English, Arabic or Urdu",
];
