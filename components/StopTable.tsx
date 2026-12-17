import Link from "next/link";
import type { SetupRoute, Station } from "@/content/types";
import { routeName } from "@/lib/names";
import { sharedStations } from "@/lib/geometry";

/** Every stop on the network, in travelling order. */
const ORDER = [
  "first-call",
  "checklist",
  "documents",
  "investment",
  "startup-docs",
  "entrepreneur-reg",
  "cr",
  "activation",
  "bank",
  "open",
];

/**
 * A timetable: stops down the side, one column per route, and each route's
 * line running down its own column. A stop the route skips shows unlit track.
 */
export function StopTable({ routes, stations }: { routes: SetupRoute[]; stations: Record<string, Station> }) {
  const stops = ORDER.filter((id) => routes.some((r) => r.stations.includes(id)));
  return (
    <div className="tt-wrap">
      <table className="tt">
        <caption className="visually-hidden">Which stops each company setup route calls at</caption>
        <thead>
          <tr>
            <td />
            {routes.map((r) => (
              <th key={r.slug} scope="col" data-line={r.color}>
                <span className="tt__dot" aria-hidden="true" />
                <span className="tt__route">{r.line}</span>
                <span className="tt__who">{r.forWho[0]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {stops.map((id, row) => (
            <tr key={id}>
              <th scope="row">{stations[id].name.replace("\n", " ")}</th>
              {routes.map((r) => {
                const at = r.stations.includes(id);
                const first = r.stations[0] === id;
                const last = r.stations[r.stations.length - 1] === id;
                return (
                  <td
                    key={r.slug}
                    data-line={r.color}
                    data-at={at || undefined}
                    data-ix={(sharedStations as readonly string[]).includes(id) || undefined}
                    data-first={first || undefined}
                    data-last={last || undefined}
                    data-row={row}
                  >
                    <span className="visually-hidden">{at ? "Stops here" : "Passes by"}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td />
            {routes.map((r) => (
              <td key={r.slug}>
                <Link href={`/saudi/${r.slug}`}>
                  Full route<span className="visually-hidden">: {routeName(r)}</span>
                </Link>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
