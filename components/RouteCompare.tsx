import Link from "next/link";
import type { SetupRoute, Station } from "@/content/types";
import { routeName } from "@/lib/names";
import { CheckIcon } from "./Icons";

/** Every step across the three routes, in order. */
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

/** Break points for the long words in this table, so narrow phones hyphenate them cleanly. */
const SOFT: Record<string, string> = {
  Requirements: "Require\u00ADments",
  Entrepreneur: "Entre\u00ADpreneur",
  Commercial: "Com\u00ADmercial",
  Investment: "Invest\u00ADment",
  Supporting: "Sup\u00ADporting",
  registration: "regis\u00ADtration",
  documents: "docu\u00ADments",
};
const soft = (text: string) => text.replace(/[A-Za-z]+/g, (w) => SOFT[w] ?? w);

/** The three routes side by side: one row per step, a tick where the route includes it. */
export function RouteCompare({ routes, stations }: { routes: SetupRoute[]; stations: Record<string, Station> }) {
  const steps = ORDER.filter((id) => routes.some((r) => r.stations.includes(id)));
  return (
    <div className="cmp-wrap">
      <table className="cmp">
        <caption className="visually-hidden">Which steps each company setup route includes</caption>
        <thead>
          <tr>
            <th className="cmp__corner" scope="col">
              Step
            </th>
            {routes.map((r) => (
              <th key={r.slug} scope="col" data-line={r.color}>
                <span className="cmp__route">{soft(r.line)}</span>
                <span className="cmp__who">{r.forWho[0]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {steps.map((id) => (
            <tr key={id}>
              <th scope="row">
                <span className="cmp__step">{soft(stations[id].name.replace("\n", " "))}</span>
                <span className="cmp__sum">{stations[id].summary}</span>
              </th>
              {routes.map((r) =>
                r.stations.includes(id) ? (
                  <td key={r.slug} className="cmp__yes">
                    <CheckIcon />
                    <span className="visually-hidden">Included</span>
                  </td>
                ) : (
                  <td key={r.slug} className="cmp__no">
                    <span aria-hidden="true">–</span>
                    <span className="visually-hidden">Not on this route</span>
                  </td>
                ),
              )}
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
