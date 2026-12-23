import Link from "next/link";
import type { Business, ConnectingService, Faq, SetupRoute, Station, Testimonial } from "@/content/types";
import { independenceLine, logosForText, stepLogos } from "@/lib/logos";
import { generalMessage, routeMessage, whatsappLink } from "@/lib/whatsapp";
import type { PictureName } from "@/lib/photos";
import { ArrowIcon, ChatIcon, CheckIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { Logo, LogoCells } from "./Logo";
import { Photo } from "./Photo";

/** A route's steps, numbered, with the authority's logo where one is on file. */
export function RouteSteps({ route, stations }: { route: SetupRoute; stations: Record<string, Station> }) {
  const withLogos = route.stations.some((id) => stepLogos[id]);
  return (
    <div>
      <ol className="steps">
        {route.stations.map((id) => (
          <li key={id}>
            <div>
              <h3>
                {stations[id].name.replace("\n", " ")}
                {stations[id].termAr && (
                  <span className="ar" lang="ar" dir="rtl">
                    {stations[id].termAr}
                  </span>
                )}
              </h3>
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

/** Which still life stands for each connecting service. */
const SERVICE_ART: Record<string, PictureName> = {
  "attestation-translation": "seal",
  trademarks: "stone",
  residency: "key",
};

/** The connecting services as three pictures, each one a link to its details. */
export function ServiceTiles({ items }: { items: ConnectingService[] }) {
  return (
    <ul className="tiles">
      {items.map((s) => (
        <li key={s.id}>
          <Link href={`/saudi/more-services#${s.id}`} className="tile">
            <Photo
              name={SERVICE_ART[s.id]}
              sizes="(min-width: 1376px) 410px, (min-width: 760px) 31vw, 100vw"
              className="tile__img"
              focus="50% 25%"
              decorative
            />
            <h3>
              {s.title}
              <ArrowIcon />
            </h3>
            <p>{s.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The same services in full: a picture beside what the work includes. */
export function ServiceRows({ items }: { items: ConnectingService[] }) {
  return (
    <div className="rows">
      {items.map((s) => (
        <article key={s.id} id={s.id} className="row">
          <Photo
            name={SERVICE_ART[s.id]}
            sizes="(min-width: 1376px) 600px, (min-width: 900px) 46vw, 100vw"
            className="row__img"
          />
          <div className="row__body">
            <h2>{s.title}</h2>
            <p className="lede">{s.summary}</p>
            <ul className="ticks">
              {s.points.map((p) => (
                <li key={p}>
                  <CheckIcon />
                  {p}
                </li>
              ))}
            </ul>
            <a
              className="btn btn--wa"
              href={whatsappLink(`Hello Dar El Wasl, I’d like help with ${s.title.toLowerCase()}.`)}
              target="_blank"
              rel="noopener"
            >
              <ChatIcon />
              Message us on WhatsApp<span className="visually-hidden"> about {s.title.toLowerCase()}</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  const samples = items.some((t) => t.sample);
  return (
    <section className="section section--sky" aria-labelledby="quotes-h">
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

/** The close of every page: the open doorway, the one action, and the firm's contact details. */
export function CtaBand({
  business,
  route,
  heading = "Tell us what you want to open.",
  image = "enfilade",
  body = "One adviser reads your message and writes back with your route and a checklist of what we need from you, in English, Arabic or Urdu.",
}: {
  business: Business;
  route?: SetupRoute;
  heading?: string;
  body?: string;
  image?: PictureName;
}) {
  const href = whatsappLink(route ? routeMessage(route) : generalMessage);
  return (
    <section className="close" aria-labelledby="cta-h">
      <Photo
        name={image}
        phone={image === "enfilade" ? "enfilade-m" : undefined}
        sizes="(min-width: 1000px) 56vw, 100vw"
        className="close__img"
        focus={image === "enfilade" ? "62% 60%" : undefined}
        decorative
      />
      <div className="close__panel">
        <h2 id="cta-h">{heading}</h2>
        <p className="lede">{body}</p>
        <a className="btn btn--wa btn--lg" href={href} target="_blank" rel="noopener">
          <ChatIcon />
          {route ? "Send this route on WhatsApp" : "Message us on WhatsApp"}
        </a>
        <ul className="close__contact">
          <li>
            <PhoneIcon />
            <a href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>
          </li>
          <li>
            <MailIcon />
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </li>
          <li>
            <PinIcon />
            {business.city}, Saudi Arabia
          </li>
        </ul>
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

/**
 * A ruled checklist; a line that names an authority or platform carries its logo.
 * Ticked lines are what we deliver or confirm; `todo` lines are open boxes, for what the client still has to bring.
 */
export function Checklist({ items, label, todo = false }: { items: string[]; label?: string; todo?: boolean }) {
  const rows = items.map((x) => ({ text: x, ids: logosForText(x) }));
  return (
    <div>
      <ul className="checklist" aria-label={label}>
        {rows.map(({ text, ids }) => (
          <li key={text} data-logos={ids.length > 1 ? "many" : undefined}>
            {todo ? <span className="checklist__open" aria-hidden="true" /> : <CheckIcon />}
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
