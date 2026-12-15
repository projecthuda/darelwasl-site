/** Network map geometry: octilinear lines (0° and 45°) with rounded bends. */

export type Pt = [number, number];

export const MAP = { w: 1280, h: 368, trunk: 196, gap: 12 } as const;

/** Station x positions along the network. */
export const X = {
  "first-call": 56,
  checklist: 200,
  branchOut: 272,
  branchIn: 372,
  documents: 470,
  investment: 640,
  "startup-docs": 470,
  "entrepreneur-reg": 640,
  mergeOut: 740,
  mergeIn: 840,
  cr: 892,
  activation: 1004,
  bank: 1108,
  open: 1212,
} as const;

const T = MAP.trunk;
const G = MAP.gap;
export const BLUE_Y = 84;
export const GREEN_Y = 308;

export const linePoints: Record<"blue" | "orange" | "green", Pt[]> = {
  blue: [
    [X["first-call"], T - G],
    [X.branchOut, T - G],
    [X.branchIn, BLUE_Y],
    [X.mergeOut, BLUE_Y],
    [X.mergeIn, T - G],
    [X.open, T - G],
  ],
  orange: [
    [X["first-call"], T],
    [X.open, T],
  ],
  green: [
    [X["first-call"], T + G],
    [X.branchOut, T + G],
    [X.branchIn, GREEN_Y],
    [X.mergeOut, GREEN_Y],
    [X.mergeIn, T + G],
    [X.open, T + G],
  ],
};

/** Turn a polyline into a path with rounded corners of radius r. */
export function roundedPath(pts: Pt[], r = 22): string {
  if (pts.length < 3) return `M${pts.map((p) => p.join(",")).join(" L")}`;
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    const [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(cx - px, cy - py);
    const l2 = Math.hypot(nx - cx, ny - cy);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    const ax = cx - ((cx - px) / l1) * rr;
    const ay = cy - ((cy - py) / l1) * rr;
    const bx = cx + ((nx - cx) / l2) * rr;
    const by = cy + ((ny - cy) / l2) * rr;
    d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${cx},${cy} ${bx.toFixed(1)},${by.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L${last[0]},${last[1]}`;
}

/** Where each single-line station sits. Shared stations sit on the trunk. */
export const branchStations: Record<string, { x: number; y: number; line: "blue" | "orange"; labelAbove: boolean }> = {
  documents: { x: X.documents, y: BLUE_Y, line: "blue", labelAbove: true },
  investment: { x: X.investment, y: BLUE_Y, line: "blue", labelAbove: true },
  "startup-docs": { x: X["startup-docs"], y: T, line: "orange", labelAbove: false },
  "entrepreneur-reg": { x: X["entrepreneur-reg"], y: T, line: "orange", labelAbove: false },
};

export const sharedStations = ["first-call", "checklist", "cr", "activation", "bank", "open"] as const;

/**
 * The PRO/GRO circle line: a balloon loop that leaves "Open for business",
 * runs above the trunk and rejoins its own stem.
 */
const LOOP_TOP = 52;
const LOOP_BOTTOM = 128;
const LOOP_LEFT = 968;
export const LOOP = {
  points: [
    [X.open, MAP.trunk - MAP.gap - 14],
    [X.open, LOOP_TOP],
    [LOOP_LEFT, LOOP_TOP],
    [LOOP_LEFT, LOOP_BOTTOM],
    [X.open, LOOP_BOTTOM],
  ] as Pt[],
  stations: [
    { name: "Renewals", x: 1040, y: LOOP_TOP, lx: 1040, ly: LOOP_TOP - 16, anchor: "middle" as const },
    { name: "Visas", x: 1146, y: LOOP_TOP, lx: 1146, ly: LOOP_TOP - 16, anchor: "middle" as const },
    { name: "Portals", x: LOOP_LEFT, y: 90, lx: LOOP_LEFT - 16, ly: 96, anchor: "end" as const },
  ],
  label: { x: 1090, y: 86 },
};
