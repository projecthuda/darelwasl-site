import Link from "next/link";
import type { SetupRoute, Station } from "@/content/types";
import { asset } from "@/lib/deploy";
import { routeName } from "@/lib/names";
import { ArrowIcon, CheckIcon } from "./Icons";

/** The three routes as three sheets, laid out like the checklist the client receives. Steps only one route has are marked. */
export function RouteSheets({ routes, stations }: { routes: SetupRoute[]; stations: Record<string, Station> }) {
  const shared = (id: string) => routes.every((r) => r.stations.includes(id));
  return (
    <ul className="sheets">
      {routes.map((r) => (
        <li key={r.slug} className="sheet">
          <div className="sheet__head">
            <img src={asset("/mark.svg")} alt="" width={30} height={27} />
            <span>Dar El Wasl</span>
          </div>
          <h3>{r.line}</h3>
          <p className="sheet__who">{r.forWho[0]}</p>
          <ol className="boxes">
            {r.stations.map((id) => (
              <li key={id} data-only={shared(id) ? undefined : ""}>
                <span className="box">
                  <CheckIcon />
                </span>
                <span className="boxes__name">{stations[id].name.replace("\n", " ")}</span>
                {stations[id].termAr && (
                  <span className="ar" lang="ar" dir="rtl">
                    {stations[id].termAr}
                  </span>
                )}
              </li>
            ))}
          </ol>
          <Link className="sheet__link" href={`/saudi/${r.slug}`}>
            See the full route<span className="visually-hidden">: {routeName(r)}</span>
            <ArrowIcon />
          </Link>
        </li>
      ))}
    </ul>
  );
}
