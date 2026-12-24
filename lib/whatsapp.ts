import { business } from "@/content/site";
import type { Activity, SetupRoute } from "@/content/types";

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${business.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** A message that already carries the route and the intake questions. */
export function routeMessage(route: SetupRoute) {
  return [
    route.whatsappIntro,
    "",
    "My activities: ",
    "Ownership: ",
    "Nationality / residency: ",
    "Documents I already have: ",
  ].join("\n");
}

export const generalMessage = [
  "Hello Dar El Wasl, I’d like to set up a company in Saudi Arabia.",
  "",
  "My activities: ",
  "Ownership: ",
  "Nationality / residency: ",
].join("\n");

/** A message that names the activity whose page the visitor is reading. */
export const activityMessage = (a: Activity) =>
  [
    `Hello Dar El Wasl, I’d like to set up ${a.what} in Saudi Arabia.`,
    "",
    "What it will do: ",
    "Ownership: ",
    "Nationality / residency: ",
  ].join("\n");
