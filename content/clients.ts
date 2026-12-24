import type { Client } from "./types";

/** As the owner states it. Update the number here and it changes everywhere. */
export const clientCount = "50+";

/** Client logos supplied by the owner. Shapes and colours are the client's own; only the background is removed. */
export const clients: Client[] = [
  { name: "Tony & Chelsea", file: "tony-chelsea.webp", width: 520, height: 236 },
  { name: "Wemla", file: "wemla.webp", width: 520, height: 204 },
  { name: "Barq Express", file: "barq-express.webp", width: 520, height: 350, scale: 1.3 },
  { name: "Adeera Hospitality", file: "adeera-hospitality.webp", width: 444, height: 360, scale: 1.42 },
  { name: "Dawa Health", file: "dawa-health.webp", width: 520, height: 229, scale: 1.12 },
  { name: "Tuqa Energy Solutions", file: "tuqa-energy.webp", width: 286, height: 360, scale: 1.55 },
  { name: "SafeLink", file: "safelink.webp", width: 520, height: 188 },
];
