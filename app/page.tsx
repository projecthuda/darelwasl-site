import Link from "next/link";
import { FirstMessage } from "@/components/FirstMessage";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { LogoBand } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { RouteSheets } from "@/components/RouteSheets";
import { Checklist, CtaBand, FaqList, ServiceTiles, Testimonials } from "@/components/Sections";
import { Thread } from "@/components/Thread";
import {
  getActivation,
  getConnectingServices,
  getFaqs,
  getGuides,
  getHowWeWork,
  getProGro,
  getRoutes,
  getStations,
  getTestimonials,
} from "@/lib/content";
import { faqGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Setup in Saudi Arabia | Dar El Wasl",
  description:
    "Business setup in Saudi Arabia for foreign investors, entrepreneurs and GCC nationals: one adviser on WhatsApp, a written checklist and every step.",
  path: "/",
  absoluteTitle: true,
});

/** The guides people search for most, linked from the home page. */
const HOME_GUIDES = [
  "company-setup-saudi-arabia",
  "foreign-ownership-saudi-arabia",
  "investor-visa-saudi-arabia",
  "premium-residency-saudi-arabia",
];

/** A picture that takes half the page on a wide screen and the text column on a narrow one. */
const HALF = "(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw";

export default async function Home() {
  const [routes, stations, activation, proGro, connecting, faqs, testimonials, howWeWork, guides] = await Promise.all([
    getRoutes(),
    getStations(),
    getActivation(),
    getProGro(),
    getConnectingServices(),
    getFaqs(),
    getTestimonials(),
    getHowWeWork(),
    getGuides(),
  ]);

  return (
    <>
      <JsonLd graph={[faqGraph(faqs.slice(0, 4), "/")]} />

      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <h1 id="hero-h">Company setup in Saudi Arabia, with one adviser on WhatsApp.</h1>
            <FirstMessage />
          </div>
          <Photo name="hero-s" sizes="(min-width: 1000px) 50vw, 92vw" priority className="hero__art" />
        </div>
      </section>

      <LogoBand />

      <section className="section section--sky" aria-labelledby="reply-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="reply-h">A person reads it and writes back with your checklist.</h2>
            <p className="lede">
              You deal with one adviser, on WhatsApp, from the first message to the day you open for business. Before
              you spend anything, we confirm whether your activity allows 100% foreign ownership and on what conditions.
            </p>
          </div>
          <Thread steps={howWeWork} />
          <p className="small-note thread-note">
            An example conversation. Yours depends on your activity and ownership.
          </p>
        </div>
      </section>

      <section className="section" id="routes" aria-labelledby="routes-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="routes-h">Three routes to a Saudi company.</h2>
            <p className="lede">
              Your route depends on who owns the company. All three lead to commercial registration, and we confirm
              yours against your activities on the first call.
            </p>
          </div>
          <Photo name="doors" sizes="(min-width: 1376px) 1280px, 92vw" className="routes__img" focus="50% 74%" />
          <RouteSheets routes={routes} stations={stations} />
          <p className="small-note">
            Shaded steps belong to that route only. <Link href="/saudi">Compare every step side by side</Link>.
          </p>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="activation-h">
        <div className="wrap split">
          <div className="split__head">
            <h2 id="activation-h">{activation.lead}</h2>
            <p className="lede">{activation.intro}</p>
          </div>
          <Photo name="cards" sizes={HALF} className="split__img" />
          <div className="split__body">
            <Checklist items={activation.checklist} label="Activation checklist" logos={false} />
            <Link className="more" href="/saudi/activation">
              How activation works
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--night" aria-labelledby="pro-h">
        <div className="wrap split split--end">
          <div className="split__head">
            <h2 id="pro-h">{proGro.lead}</h2>
            <p className="lede">{proGro.intro}</p>
          </div>
          <Photo name="folders" sizes={HALF} className="split__img" />
          <div className="split__body">
            <ul className="areas">
              {proGro.areas.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </li>
              ))}
            </ul>
            <Link className="more" href="/saudi/pro-services">
              PRO/GRO services in detail
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="more-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="more-h">Other services along the way.</h2>
            <p className="lede">Documents, brand protection and residency, handled alongside your company setup.</p>
          </div>
          <ServiceTiles items={connecting} />
        </div>
      </section>

      <Testimonials items={testimonials} />

      <section className="section section--night" aria-labelledby="guides-h">
        <div className="wrap split">
          <div className="split__head">
            <h2 id="guides-h">Read up before you write to us.</h2>
            <p className="lede">
              Plain-English guides to how each part of a Saudi setup works today, checked against the official sources.
            </p>
          </div>
          <Photo name="books" sizes={HALF} className="split__img" />
          <div className="split__body">
            <ul className="lines">
              {HOME_GUIDES.flatMap((slug) => guides.filter((g) => g.slug === slug)).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`}>
                    {g.title}
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="more" href="/guides">
              All guides
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2 id="faq-h">Questions people ask first</h2>
            <p className="muted">
              More in the <Link href="/resources/faqs">full list of questions</Link>.
            </p>
          </div>
          <FaqList items={faqs.slice(0, 4)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
