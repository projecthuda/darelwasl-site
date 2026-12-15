import Link from "next/link";
import type { Business, ConnectingService, Faq, SetupRoute, Station, Testimonial } from "@/content/types";
import { sharedStations } from "@/lib/geometry";
import { generalMessage, routeMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";

/** Timetable-style comparison of the three routes. */
export function RouteTimetable({ routes }: { routes: SetupRoute[] }) {
  return (
    <div className="table-scroll">
      <table className="timetable">
        <caption className="visually-hidden">Comparison of the three company setup routes</caption>
        <thead>
          <tr>
            <td />
            {routes.map((r) => (
              <th key={r.slug} scope="col" data-line={r.color}>
                <Link href={`/saudi/${r.slug}`}>{r.line}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Who it is for</th>
            {routes.map((r) => (
              <td key={r.slug}>{r.forWho[0]}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">Key registration</th>
            {routes.map((r) => (
              <td key={r.slug}>{r.registration}</td>
            ))}
          </tr>
          <tr>
            <th scope="row">What we need from you</th>
            {routes.map((r) => (
              <td key={r.slug}>
                <ul>
                  {r.needFromYou.slice(0, 3).map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Stops to open for business</th>
            {routes.map((r) => (
              <td key={r.slug}>
                <span className="big">{r.stations.length}</span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** A vertical line strip of one route, like the diagram on a train door. */
export function RouteStrip({ route, stations }: { route: SetupRoute; stations: Record<string, Station> }) {
  return (
    <ol className="strip">
      {route.stations.map((id) => (
        <li
          key={id}
          data-line={route.color}
          data-shared={(sharedStations as readonly string[]).includes(id)}
        >
          <h3>{stations[id].name.replace("\n", " ")}</h3>
          <p>{stations[id].detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <div>
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function ConnectList({ items, detailed = false }: { items: ConnectingService[]; detailed?: boolean }) {
  return (
    <ul className="connect">
      {items.map((s) => (
        <li key={s.id} id={s.id}>
          <h3>
            <span className="ix-badge" aria-hidden="true" />
            {s.title}
          </h3>
          <div>
            <p>{s.summary}</p>
            {detailed && (
              <ul className="inline-points">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
          {detailed ? (
            <a
              className="btn btn--ghost btn--sm"
              href={whatsappLink(`Hello Dar El Wasl, I'd like help with ${s.title.toLowerCase()}.`)}
              target="_blank"
              rel="noopener"
            >
              Ask about this
            </a>
          ) : (
            <Link className="btn btn--ghost btn--sm" href={`/saudi/more-services#${s.id}`}>
              Details
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section className="section rule-top" aria-labelledby="quotes-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="quotes-h">What clients say</h2>
        </div>
        <div className="quotes">
          {items.map((t) => (
            <figure key={t.quote} style={{ margin: 0 }}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                {t.name}
                {t.role ? `, ${t.role}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  business,
  route,
  heading = "Tell us your activities and ownership. We'll map your route.",
}: {
  business: Business;
  route?: SetupRoute;
  heading?: string;
}) {
  const href = whatsappLink(route ? routeMessage(route) : generalMessage);
  return (
    <section className="section section--navy" aria-labelledby="cta-h">
      <div className="wrap cta">
        <h2 id="cta-h">{heading}</h2>
        <div className="cta__side">
          <p>
            Send a WhatsApp message with a few lines about your business. We reply with the route that fits and what we
            need from you.
          </p>
          <a className="btn btn--on-navy btn--lg" href={href} target="_blank" rel="noopener">
            <ChatIcon />
            Message us on WhatsApp
          </a>
          <div className="cta__contact">
            <a href={`tel:${business.phoneE164}`}>Call {business.phoneDisplay}</a>
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((t, i) =>
          i === trail.length - 1 ? (
            <li key={t.path} aria-current="page">
              {t.name}
            </li>
          ) : (
            <li key={t.path}>
              <Link href={t.path}>{t.name}</Link>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
