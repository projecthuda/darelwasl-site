import type { IncludedGroup } from "./types";

/** The three ways to take the work: each column includes everything in the one before it. */
export const plans = [
  {
    name: "Company setup",
    short: "Setup",
    help: ["Company setup"],
    what: "From first call to commercial registration",
  },
  {
    name: "Setup and activation",
    short: "Activation",
    help: ["Company setup", "Activation"],
    what: "To the day you can open",
  },
  {
    name: "Setup, activation and PRO/GRO",
    short: "PRO/GRO",
    help: ["Company setup", "Activation", "PRO/GRO services"],
    what: "And everything after it",
  },
] as const;

export const included: IncludedGroup[] = [
  {
    title: "Setup",
    from: 0,
    rows: [
      { text: "A 15 to 30 minute consultation" },
      { text: "A check on foreign ownership for your activity" },
      { text: "Your written requirements checklist" },
      { text: "Attestation and Arabic translation, coordinated", note: "Where your documents need it" },
      { text: "Investment registration with MISA", note: "On the foreign investor route" },
      { text: "Company formation and commercial registration (CR)" },
    ],
  },
  {
    title: "Activation",
    from: 1,
    rows: [
      { text: "National Address (SPL)" },
      { text: "ZATCA registration for zakat and tax", note: "If applicable" },
      { text: "GOSI registration", note: "If you have employees" },
      { text: "Chamber of Commerce membership", note: "As required" },
      { text: "Government portals set up or updated" },
      { text: "Banking and invoicing readiness" },
    ],
  },
  {
    title: "Ongoing PRO/GRO",
    from: 2,
    rows: [
      { text: "Licence and membership renewals, with deadline reminders" },
      { text: "Portal registrations, follow-ups and data updates" },
      { text: "Employee registrations, visas and health insurance", note: "Case by case" },
      { text: "Changes to address, activity or ownership" },
      { text: "A confirmation when each task is done" },
    ],
  },
];

/** Costs that go to someone other than Wasl Arabia. */
export const chargedByOthers = [
  { title: "Government fees", detail: "Charged by the authority for each registration, licence and renewal." },
  { title: "Attestation and translation", detail: "Charged by ministries, embassies and licensed translators." },
  { title: "Office rent", detail: "Paid to your landlord under a registered lease." },
  { title: "Visas and insurance", detail: "Visa and permit fees, and health cover for each employee." },
];
