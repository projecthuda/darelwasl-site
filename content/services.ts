import type { Step } from "./types";

/** The activation steps in short, on the page that compares the routes. */
export const activation = {
  intro:
    "Most delays happen after registration: registrations, address steps, portals and ongoing compliance. We set the sequence and track every step.",
  checklist: [
    "National Address (SPL) and contact details",
    "ZATCA registration for zakat and tax, if applicable",
    "GOSI registration if you have employees",
    "Chamber of Commerce membership, as required",
    "Government portals set up or updated",
    "Banking and invoicing readiness",
    "Reminders for renewals and filings",
  ],
};

/** How an engagement runs, the same four steps on the home page and About. */
export const howWeWork: Step[] = [
  {
    title: "First call",
    detail: "A 15 to 30 minute consultation. We confirm your activities, your ownership and the route that fits.",
  },
  {
    title: "Requirements checklist",
    detail: "A written list of the documents and steps for your case, before you spend time or money.",
  },
  {
    title: "We do the registrations",
    detail: "Documents, submissions, formation and licensing, ending with your commercial registration.",
  },
  {
    title: "Activation and opening",
    detail:
      "National Address, ZATCA and the government portals set up in order, with a confirmation as each one is done.",
  },
];

export const intake = [
  "What the company will do, in one to three lines",
  "Who will own it: you, your company or several people",
  "The nationality of the owners, and where they live",
  "The documents you already have",
  "Your preferred language: English, Arabic or Urdu",
];
