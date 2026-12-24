import Link from "next/link";
import type { Faq, SetupRoute, Station, Testimonial } from "@/content/types";
import { independenceLine, logosForText, stepLogos } from "@/lib/logos";
import { generalMessage, routeMessage, whatsappLink } from "@/lib/whatsapp";
import type { PictureName } from "@/lib/photos";
import { Inline } from "./Guide";
import { ArrowIcon, ChatIcon, CheckIcon } from "./Icons";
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
            <p>
              <Inline text={f.a} />
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}

/** Clients in their own words. They knew the firm by its earlier name, so the section says so once. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section className="section section--sky" aria-labelledby="quotes-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="quotes-h">What clients say</h2>
          <p className="lede">They knew us as Dar El Wasl, our name before Wasl Arabia.</p>
        </div>
        <div className="quotes">
          {items.map((t) => {
            const [before, after] = t.quote.split(t.key);
            return (
              <figure key={t.name} className="quote">
                <blockquote>
                  <p>
                    {before}
                    <strong>{t.key}</strong>
                    {after}
                  </p>
                </blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.country}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** The close of every page: the one action beside a photograph of Jeddah. The contact details follow in the footer. */
export function CtaBand({
  route,
  heading = "Tell us what you want to open.",
  image = "jeddah-lagoon",
  body = "One adviser reads your message and writes back with your route and a checklist of what we need from you, in English, Arabic or Urdu.",
}: {
  route?: SetupRoute;
  heading?: string;
  body?: string;
  image?: PictureName;
}) {
  const href = whatsappLink(route ? routeMessage(route) : generalMessage);
  return (
    <section className="close" aria-labelledby="cta-h">
      <div className="wrap close__grid">
        <div className="close__text">
          <h2 id="cta-h">{heading}</h2>
          <p className="lede">{body}</p>
          <a className="btn btn--wa btn--lg" href={href} target="_blank" rel="noopener">
            <ChatIcon />
            {route ? "Send this route on WhatsApp" : "Message us on WhatsApp"}
          </a>
        </div>
        <Photo
          name={image}
          sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw"
          className="close__img"
          focus={image === "jeddah-lagoon" ? "50% 60%" : undefined}
          decorative
        />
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
 * `logos={false}` leaves the logos out where the page already shows them.
 */
export function Checklist({
  items,
  label,
  todo = false,
  logos = true,
}: {
  items: string[];
  label?: string;
  todo?: boolean;
  logos?: boolean;
}) {
  const rows = items.map((x) => ({ text: x, ids: logos ? logosForText(x) : [] }));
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
