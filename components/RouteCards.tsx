import Link from "next/link";
import type { SetupRoute } from "@/content/types";
import type { PictureName } from "@/lib/photos";
import { ArrowIcon } from "./Icons";
import { Photo } from "./Photo";

/** Jeddah, one photograph per route. The route's own page opens with the same one. */
export const ROUTE_IMAGE: Record<SetupRoute["slug"], [PictureName, string]> = {
  "foreign-investors": ["jeddah-port", "35% 60%"],
  entrepreneur: ["jeddah-streets-night", "38% 45%"],
  gcc: ["jeddah-industry", "55% 55%"],
};

/** The three routes as three photographs, each with who it is for. */
export function RouteCards({ routes }: { routes: SetupRoute[] }) {
  return (
    <ul className="routes">
      {routes.map((r) => (
        <li key={r.slug}>
          <Link href={`/saudi/${r.slug}`}>
            <Photo
              name={ROUTE_IMAGE[r.slug][0]}
              focus={ROUTE_IMAGE[r.slug][1]}
              sizes="(min-width: 1376px) 410px, (min-width: 760px) 30vw, 128px"
              decorative
            />
            <div className="routes__text">
              <h3>
                {r.line}
                <ArrowIcon />
              </h3>
              <p>{r.forWho[0]}.</p>
              <p className="routes__how">{r.registration}.</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
