import Link from "next/link";
import type { Business, ConnectingService, Faq, SetupRoute, Station, Testimonial } from "@/content/types";
import { independenceLine, logosForText, stepLogos } from "@/lib/logos";
import { generalMessage, routeMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, CheckIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { Logo, LogoCells } from "./Logo";

/** A route's steps, numbered, with the authority's logo where one is on file. */
export function RouteSteps({ route, stations }: { route: SetupRoute; stations: Record<string, Station> }) {
  const withLogos = route.stations.some((id) => stepLogos[id]);
  return (
    <div>
      <ol className="steps">
        {route.stations.map((id) => (
          <li key={id}>
            <div>
              <h3>{stations[id].name.replace("\n", " ")}</h3>
              <p>{stations[id].detail}</p>
              {stepLogos[id] && <LogoCells ids={stepLogos[id]!} label="Authorities and platforms for this step" />}
            </div>
          </li>
        ))}
      </ol>
      {withLogos && <p className="small-note">{independenceLine}</p>}
    </div>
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
              className="btn btn--wa btn--sm"
              href={whatsappLink(`Hello Dar El Wasl, I’d like help with ${s.title.toLowerCase()}.`)}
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
    <section className="section section--tint" aria-labelledby="quotes-h">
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
            <figure key={t.quote} className="quote">
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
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

/** The close of every page: the one action, and the firm's contact details beside it. */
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
      <div className="wrap close__grid">
        <div className="close__body">
          <h2 id="cta-h">{heading}</h2>
          <p>{body}</p>
          <a className="btn btn--wa btn--lg" href={href} target="_blank" rel="noopener">
            <ChatIcon />
            {route ? "Send this route on WhatsApp" : "Message us on WhatsApp"}
          </a>
        </div>
        <dl className="close__contact">
          <div>
            <dt>
              <PhoneIcon />
              WhatsApp and phone
            </dt>
            <dd>
              <a href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>
            </dd>
          </div>
          <div>
            <dt>
              <MailIcon />
              Email
            </dt>
            <dd>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </dd>
          </div>
          <div>
            <dt>
              <PinIcon />
              Office
            </dt>
            <dd>{business.city}, Saudi Arabia</dd>
          </div>
        </dl>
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

/** A ruled checklist; a line that names an authority or platform carries its logo. */
export function Checklist({ items, label }: { items: string[]; label?: string }) {
  const rows = items.map((x) => ({ text: x, ids: logosForText(x) }));
  return (
    <div>
      <ul className="checklist" aria-label={label}>
        {rows.map(({ text, ids }) => (
          <li key={text} data-logos={ids.length > 1 ? "many" : undefined}>
            <CheckIcon />
            <span className="checklist__text">{text}</span>
            {ids.length === 1 && (
              <span className="checklist__logo">
                <Logo id={ids[0]} />
              </span>
            )}
            {ids.length > 1 && <LogoCells ids={ids} />}
          </li>
        ))}
      </ul>
      {rows.some((r) => r.ids.length > 0) && <p className="small-note">{independenceLine}</p>}
    </div>
  );
}
