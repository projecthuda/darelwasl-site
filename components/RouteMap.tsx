"use client";

import { useState } from "react";
import type { SetupRoute, Station } from "@/content/types";
import {
  BLUE_Y,
  GREEN_Y,
  MAP,
  X,
  branchStations,
  linePoints,
  roundedPath,
  sharedStations,
} from "@/lib/geometry";
import { routeMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";

function Label({ text, x, y, above }: { text: string; x: number; y: number; above: boolean }) {
  const lines = text.split("\n");
  const lh = 19;
  const startY = above ? y - (lines.length - 1) * lh : y;
  return (
    <text className="lbl" x={x} y={startY} textAnchor="middle">
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

export function RouteMap({
  routes,
  stations,
  initial = "foreign-investors",
}: {
  routes: SetupRoute[];
  stations: Record<string, Station>;
  initial?: SetupRoute["slug"];
}) {
  const [active, setActive] = useState<SetupRoute["slug"]>(initial);
  const route = routes.find((r) => r.slug === active) ?? routes[0];
  const T = MAP.trunk;
  const G = MAP.gap;
  const order = (id: string) => route.stations.indexOf(id);

  return (
    <div className="network" data-line={route.color}>
      <div className="network__bar">
        <fieldset className="picker">
          <legend>Your route:</legend>
          {routes.map((r) => (
            <button
              key={r.slug}
              type="button"
              className="picker__btn"
              data-line={r.color}
              aria-pressed={r.slug === active}
              aria-controls="route-stops"
              onClick={() => setActive(r.slug)}
            >
              <span className="roundel" data-line={r.color} aria-hidden="true" />
              {r.line}
            </button>
          ))}
        </fieldset>
        <a className="btn btn--primary" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
          <ChatIcon />
          Send this route on WhatsApp
        </a>
      </div>

      <div className="netmap">
        <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} role="img" aria-labelledby="netmap-title netmap-desc">
          <title id="netmap-title">Map of the three company setup routes in Saudi Arabia</title>
          <desc id="netmap-desc">
            The foreign investor, entrepreneur and GCC national routes all start at a first call and a requirements
            checklist. The foreign investor route then passes document attestation and investment registration, the
            entrepreneur route passes supporting documents and entrepreneur registration, and the GCC route goes
            straight to formation. All three meet at commercial registration, then continue through activation and
            bank and invoicing to open for business, where the PRO/GRO circle line begins.
          </desc>

          {routes
            .filter((r) => r.slug !== active)
            .map((r) => (
              <path
                key={r.slug}
                className="ln"
                data-line={r.color}
                d={roundedPath(linePoints[r.color])}
                onClick={() => setActive(r.slug)}
              />
            ))}
          <path
            key={`on-${active}`}
            className="ln ln--on ln--draw"
            data-line={route.color}
            pathLength={1}
            d={roundedPath(linePoints[route.color])}
          />

          <text className={`note${active === "gcc" ? " note--on" : ""}`} x={(X.branchIn + X.mergeOut) / 2} y={GREEN_Y + 34} textAnchor="middle">
            No investment stops: straight to formation
          </text>

          {Object.entries(branchStations).map(([id, s]) => {
            const i = order(id);
            const on = i >= 0;
            return (
              <g
                key={`${id}-${active}`}
                className={`stn${on ? " stn--on" : ""}`}
                data-line={s.line}
                style={{ ["--i" as string]: i }}
              >
                <circle cx={s.x} cy={s.y} r={9} />
                <Label
                  text={stations[id].name}
                  x={s.x}
                  y={s.labelAbove ? BLUE_Y - 26 : T + 38}
                  above={s.labelAbove}
                />
              </g>
            );
          })}

          <circle className="terminal-ring" cx={X.open} cy={T} r={40} />
          <text className="circle-lbl" x={X.open} y={T - 56} textAnchor="middle">
            PRO/GRO circle line
          </text>

          {sharedStations.map((id) => (
            <g key={id} className="ix">
              <rect x={X[id] - 12} y={T - G - 14} width={24} height={2 * G + 28} rx={12} />
              <Label text={stations[id].name} x={X[id]} y={T + G + 50} above={false} />
            </g>
          ))}
        </svg>
      </div>

      <div className="route-head">
        <h2>
          {route.line} route: {route.stations.length} stops
        </h2>
        <a href={`/saudi/${route.slug}`}>See the full {route.line.toLowerCase()} route</a>
      </div>
      <ol className="stops" id="route-stops" aria-live="polite">
        {route.stations.map((id) => {
          const shared = (sharedStations as readonly string[]).includes(id);
          return (
            <li key={`${route.slug}-${id}`} data-line={route.color} data-shared={shared}>
              <h3>{stations[id].name}</h3>
              <p>{stations[id].detail}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
