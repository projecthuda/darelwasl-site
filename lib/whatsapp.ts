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
    "What it will do: ",
    "Who owns it: ",
    "My nationality: ",
    "Papers I already have: ",
  ].join("\n");
}

export const generalMessage = [
  "Hello Wasl Arabia, I’d like to open a company in Jeddah.",
  "",
  "What it will do: ",
  "Who owns it: ",
  "My nationality: ",
].join("\n");

/** Asking for the price, of one of our services or of the whole setup. */
export const priceMessage = (service?: string) =>
  [
    service
      ? `Hello Wasl Arabia, how much does “${service}” cost for my company?`
      : "Hello Wasl Arabia, how much does it cost to open a company in Jeddah?",
    "",
    "What it will do: ",
    "Who owns it: ",
    "How many people will work there: ",
  ].join("\n");

/** A message that names the activity whose page the visitor is reading. */
export const activityMessage = (a: Activity) =>
  [
    `Hello Wasl Arabia, I’d like to open ${a.what} in Jeddah.`,
    "",
    "What it will do: ",
    "Who owns it: ",
    "My nationality: ",
  ].join("\n");
