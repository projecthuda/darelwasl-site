"use client";

import Link from "next/link";
import { useState } from "react";
import type { SetupRoute, Station } from "@/content/types";
import {
  BLUE_Y,
  GREEN_Y,
  LOOP,
  MAP,
  X,
  branchStations,
  linePoints,
  roundedPath,
  sharedStations,
} from "@/lib/geometry";
import { routeMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";

function Label({ text, x, y, above, anchor = "middle" }: { text: string; x: number; y: number; above: boolean; anchor?: "middle" | "start" | "end" }) {
  const lines = text.split("\n");
  const lh = 19;
  const startY = above ? y - (lines.length - 1) * lh : y;
  return (
    <text className="lbl" x={x} y={startY} textAnchor={anchor}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

function Picker({
  routes,
  active,
  onPick,
  className,
  legend,
}: {
  routes: SetupRoute[];
  active: string;
  onPick: (s: SetupRoute["slug"]) => void;
  className: string;
  legend: string;
}) {
  return (
    <fieldset className={className}>
      <legend>{legend}</legend>
      {routes.map((r) => (
        <button
          key={r.slug}
          type="button"
          className="picker__btn"
          data-line={r.color}
          aria-pressed={r.slug === active}
          aria-controls="route-stops"
          onClick={() => onPick(r.slug)}
        >
          <span className="roundel" data-line={r.color} aria-hidden="true" />
          {r.line}
        </button>
      ))}
    </fieldset>
  );
}

/** "Foreign investor" -> "foreign investor"; leaves acronyms like "GCC national" alone. */
const sentenceCase = (s: string) => s.replace(/^[A-Z][a-z]/, (m) => m.toLowerCase());

/**
 * The setup network. mode="explore" (home, hub): pick a line, see its stops, send it on WhatsApp.
 * mode="route" (route pages): one line lit, no controls.
 */
export function RouteMap({
  routes,
  stations,
  initial = "foreign-investors",
  mode = "explore",
}: {
  routes: SetupRoute[];
  stations: Record<string, Station>;
  initial?: SetupRoute["slug"];
  mode?: "explore" | "route";
}) {
  const [active, setActive] = useState<SetupRoute["slug"]>(initial);
  const route = routes.find((r) => r.slug === active) ?? routes[0];
  const explore = mode === "explore";
  const T = MAP.trunk;
  const G = MAP.gap;
  const order = (id: string) => route.stations.indexOf(id);
  const pick = (s: SetupRoute["slug"]) => explore && setActive(s);
  const sendRoute = (
    <a className="btn btn--wa" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
      <ChatIcon />
      Send this route on WhatsApp
    </a>
  );

  return (
    <div className={`network network--${mode}`} data-line={route.color}>
      {explore && (
        <div className="network__bar">
          <Picker routes={routes} active={active} onPick={pick} className="picker" legend="Your route:" />
          {sendRoute}
        </div>
      )}

      <div className="netmap">
        <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} role="img" aria-labelledby={`netmap-title-${mode}`}>
          <title id={`netmap-title-${mode}`}>
            {explore
              ? "Map of the three company setup routes in Saudi Arabia. All three start at a first call and a requirements checklist, take their own stops, meet at commercial registration and run on through activation and bank and invoicing to open for business, where the PRO/GRO circle line begins."
              : `Map of the ${sentenceCase(route.line)} route: ${route.stations.map((id) => stations[id].name.replace("\n", " ")).join(", ")}.`}
          </title>

          {routes
            .filter((r) => r.slug !== active)
            .map((r) => (
              <path
                key={r.slug}
                className="ln"
                data-line={r.color}
                d={roundedPath(linePoints[r.color])}
                onClick={() => pick(r.slug)}
              />
            ))}
          <path
            key={`on-${active}`}
            className="ln ln--on ln--draw"
            data-line={route.color}
            pathLength={1}
            d={roundedPath(linePoints[route.color])}
          />

          <path className="loop" d={roundedPath(LOOP.points, 20)} />
          {LOOP.stations.map((s) => (
            <g key={s.name} className="loop-stn">
              <circle cx={s.x} cy={s.y} r={6} />
              <Label text={s.name} x={s.lx} y={s.ly} above={false} anchor={s.anchor} />
            </g>
          ))}
          <text className="loop-lbl" x={LOOP.label.x} y={LOOP.label.y} textAnchor="middle">
            <tspan x={LOOP.label.x}>PRO/GRO</tspan>
            <tspan x={LOOP.label.x} dy={18}>
              circle line
            </tspan>
          </text>

          <text
            className={`note${active === "gcc" ? " note--on" : ""}`}
            x={(X.branchIn + X.mergeOut) / 2}
            y={GREEN_Y + 34}
            textAnchor="middle"
          >
            No investment stops: straight to formation
          </text>

          {Object.entries(branchStations).map(([id, s]) => {
            const i = order(id);
            return (
              <g
                key={`${id}-${active}`}
                className={`stn${i >= 0 ? " stn--on" : ""}`}
                data-line={s.line}
                style={{ ["--i" as string]: i }}
              >
                {/* A stop is a tick off the line, pointing at its name. */}
                <line x1={s.x} y1={s.y} x2={s.x} y2={s.labelAbove ? s.y - 12 : s.y + 12} />
                <Label text={stations[id].name} x={s.x} y={s.labelAbove ? BLUE_Y - 26 : T + 40} above={s.labelAbove} />
              </g>
            );
          })}

          {sharedStations.map((id) => (
            <g key={id} className="ix">
              <rect x={X[id] - 9} y={T - G - 11} width={18} height={2 * G + 22} rx={9} />
              <Label text={stations[id].name} x={X[id]} y={T + G + 52} above={false} />
            </g>
          ))}
        </svg>

        {explore && (
          <Picker routes={routes} active={active} onPick={pick} className="map-key" legend="Choose your line" />
        )}
      </div>

      {explore && (
        <>
          <div className="route-head">
            <h2>
              {route.line} route: {route.stations.length} stops
            </h2>
            <Link href={`/saudi/${route.slug}`}>Full {sentenceCase(route.line)} route</Link>
            <span className="route-head__cta">{sendRoute}</span>
          </div>
          <ol className="stops" id="route-stops" aria-live="polite">
            {route.stations.map((id) => (
              <li
                key={`${route.slug}-${id}`}
                data-line={route.color}
                data-shared={(sharedStations as readonly string[]).includes(id)}
              >
                <h3>{stations[id].name.replace("\n", " ")}</h3>
                <p>{stations[id].detail}</p>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}
