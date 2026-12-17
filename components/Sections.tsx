import Link from "next/link";
import type { Business, ConnectingService, Faq, SetupRoute, Station, Testimonial } from "@/content/types";
import { sharedStations } from "@/lib/geometry";
import { generalMessage, routeMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";

/** Timetable-style comparison of the three routes. */
export function RouteTimetable({ routes }: { routes: SetupRoute[] }) {
  return (
    <div className="compare">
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
                <MiniLine route={r} />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <ul className="compare-cards">
        {routes.map((r) => (
          <li key={r.slug} data-line={r.color}>
            <h3>
              <span className="roundel" data-line={r.color} aria-hidden="true" />
              <Link href={`/saudi/${r.slug}`}>{r.line}</Link>
            </h3>
            <dl>
              <dt>Who it is for</dt>
              <dd>{r.forWho[0]}</dd>
              <dt>Key registration</dt>
              <dd>{r.registration}</dd>
              <dt>Stops to open for business</dt>
              <dd>
                <MiniLine route={r} />
              </dd>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A route's stop count drawn as a short line with its stations. */
export function MiniLine({ route }: { route: SetupRoute }) {
  return (
    <span className="mini-line" data-line={route.color}>
      <span className="mini-line__track" aria-hidden="true">
        {route.stations.map((id) => (
          <i key={id} data-shared={(sharedStations as readonly string[]).includes(id)} />
        ))}
      </span>
      <span>{route.stations.length} stops</span>
    </span>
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

export function ConnectList({
  items,
  detailed = false,
  level = 3,
}: {
  items: ConnectingService[];
  detailed?: boolean;
  level?: 2 | 3;
}) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <ul className="connect">
      {items.map((s) => (
        <li key={s.id} id={s.id}>
          <H className="connect__title">{s.title}</H>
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
              <ChatIcon />
              Message us on WhatsApp<span className="visually-hidden"> about {s.title.toLowerCase()}</span>
            </a>
          ) : (
            <Link className="connect__more" href={`/saudi/more-services#${s.id}`}>
              More on {s.title.toLowerCase()}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  const samples = items.some((t) => t.sample);
  return (
    <section className="section" aria-labelledby="quotes-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="quotes-h">What clients say</h2>
          {samples && (
            <p className="sample-note">
              Sample reviews, shown in this preview only. Real client reviews replace them before the site goes live.
            </p>
          )}
        </div>
        <div className="quotes">
          {items.map((t) => (
            <figure key={t.quote} className="quote" data-line={t.line}>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                {t.line && <span className="roundel" data-line={t.line} aria-hidden="true" />}
                <span>
                  <strong>{t.name}</strong>
                  {t.role ? `, ${t.role}` : ""}
                  <br />
                  {t.source}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * The close of every page: a night field where the three lines run in and stop
 * at the terminal, "Open for business", with the one action that gets you there.
 */
export function CtaBand({
  business,
  route,
  heading = "Tell us what you want to open.",
  body = "One adviser reads your message and writes back with your route and a checklist of what we need from you, in English, Arabic or Urdu.",
}: {
  business: Business;
  route?: SetupRoute;
  heading?: string;
  body?: string;
}) {
  const href = whatsappLink(route ? routeMessage(route) : generalMessage);
  return (
    <section className="close" aria-labelledby="cta-h">
      <div className="wrap close__body">
        <h2 id="cta-h">{heading}</h2>
        <p>{body}</p>
        <div className="close__actions">
          <a className="btn btn--wa btn--lg" href={href} target="_blank" rel="noopener">
            <ChatIcon />
            {route ? "Send this route on WhatsApp" : "Message us on WhatsApp"}
          </a>
          <a href={`tel:${business.phoneE164}`}>Call {business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </div>
      </div>
      <div className="close__lines" aria-hidden="true">
        <div className="wrap">
          <span className="close__label">Open for business</span>
          <div className="close__tracks">
            {(route ? [route.color] : (["blue", "orange", "green"] as const)).map((c) => (
              <i key={c} data-line={c} />
            ))}
            <b className="close__cap" />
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

/** A spur line hanging off an interchange: the station's checklist as stops. */
export function Spur({ name, items }: { name: string; items: string[] }) {
  return (
    <div className="spur">
      <p className="spur__head">
        <span className="spur__ix" aria-hidden="true" />
        {name}
      </p>
      <ul className="spur__list">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}
