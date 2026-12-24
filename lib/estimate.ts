/**
 * The questions behind the cost estimate, and the WhatsApp message they become.
 * Shared in memory between the short form on Home and the full one on /cost-estimate; nothing is stored or sent.
 */
import { useSyncExternalStore } from "react";

export const OWNER = [
  "A foreign company",
  "One or more foreign individuals",
  "GCC nationals or a GCC company",
  "Saudi and foreign owners together",
  "Not sure yet",
] as const;

export const FORM = [
  "A limited liability company (LLC)",
  "A branch of a foreign company",
  "A regional headquarters",
  "Not sure yet",
] as const;

export const CITY = ["Riyadh", "Jeddah", "Dammam or Khobar", "Another city", "Not decided"] as const;

export const VISAS = ["None yet", "1 to 4", "5 to 10", "More than 10"] as const;

export const HELP = [
  "Company setup",
  "Attestation and translation",
  "Activation",
  "PRO/GRO services",
  "Trademark registration",
  "Investor or premium residency",
] as const;

export const START = ["As soon as possible", "Within three months", "Later", "Just planning"] as const;

export const OTHER_ACTIVITY = "Something else";

export type Estimate = {
  owner: string;
  activity: string;
  /** The visitor's own words, when the activity is not in the list. */
  activityText: string;
  form: string;
  city: string;
  visas: string;
  help: string[];
  start: string;
  name: string;
};

const initial: Estimate = {
  owner: "",
  activity: "",
  activityText: "",
  form: "",
  city: "",
  visas: "",
  help: [],
  start: "",
  name: "",
};
let estimate = initial;
const listeners = new Set<() => void>();

export function setEstimate(next: Partial<Estimate>) {
  estimate = { ...estimate, ...next };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useEstimate = () =>
  useSyncExternalStore(
    subscribe,
    () => estimate,
    () => initial,
  );

const tidy = (x: string) => x.trim().replace(/\s+/g, " ");

export const activityOf = (e: Estimate) => (e.activity === OTHER_ACTIVITY ? tidy(e.activityText) || "" : e.activity);

/** Whether the visitor has answered anything yet. */
export const answered = (e: Estimate) =>
  Boolean(e.owner || activityOf(e) || e.form || e.city || e.visas || e.help.length || e.start || tidy(e.name));

/** The message WhatsApp opens with. Without JavaScript there are no answers yet, so it carries the questions to fill in. */
export function estimateMessage(e: Estimate) {
  const lines: [string, string][] = [
    ["Owners", e.owner],
    ["Activity", activityOf(e)],
    ["Legal form", e.form],
    ["City", e.city],
    ["Visas in the first year", e.visas],
    ["Help needed", e.help.join(", ")],
    ["Start", e.start],
    ["Name", tidy(e.name)],
  ];
  const answered = lines.filter(([, v]) => v);
  const shown = answered.length ? answered : lines.slice(0, 5);
  return [
    "Hello Dar El Wasl, I’d like a cost estimate for a company in Saudi Arabia.",
    "",
    ...shown.map(([k, v]) => `${k}: ${v}`),
  ].join("\n");
}
