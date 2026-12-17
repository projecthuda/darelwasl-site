import type { SetupRoute } from "@/content/types";

/** A route's name inside a sentence: "the foreign investor route", "the GCC national route". */
export function routeName(route: SetupRoute) {
  const [first, ...rest] = route.line.split(" ");
  return [first === first.toUpperCase() ? first : first.toLowerCase(), ...rest].join(" ");
}
