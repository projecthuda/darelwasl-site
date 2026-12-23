import Link from "next/link";
import { FirstMessage } from "@/components/FirstMessage";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { LogoBand, LogoTiles } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { RouteSheets } from "@/components/RouteSheets";
import { Checklist, CtaBand, FaqList, ServiceTiles, Testimonials } from "@/components/Sections";
import { Thread } from "@/components/Thread";
import {
  getActivation,
  getBusiness,
  getConnectingServices,
  getFaqs,
  getGuides,
  getHowWeWork,
  getProGro,
  getRoutes,
  getStations,
  getTestimonials,
} from "@/lib/content";
import { independenceLine } from "@/lib/logos";
import { faqGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Setup in Saudi Arabia | Dar El Wasl",
  description:
    "Business setup in Saudi Arabia for foreign investors, entrepreneurs and GCC nationals: one adviser on WhatsApp, a written checklist and every step.",
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  const [business, routes, stations, activation, proGro, connecting, faqs, testimonials, howWeWork, guides] =
    await Promise.all([
      getBusiness(),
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
      <JsonLd graph={[faqGraph(faqs.slice(0, 6), "/")]} />

      <section className="hero" aria-labelledby="hero-h">
        <Photo name="hero-d" phone="hero-m" sizes="(min-width: 1600px) 1300px, 78vw" priority className="hero__art" />
        <div className="wrap hero__body">
          <h1 id="hero-h">Company setup in Saudi Arabia, with one adviser on WhatsApp.</h1>
          <FirstMessage />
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

      <section className="section section--routes" id="routes" aria-labelledby="routes-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="routes-h">Three routes to a Saudi company.</h2>
            <p className="lede">
              Your route depends on who owns the company. All three lead to commercial registration, and we confirm
              yours against your activities on the first call.
            </p>
          </div>
        </div>
        <Photo name="doors" sizes="100vw" className="routes__img" focus="50% 70%" />
        <div className="wrap routes__sheets">
          <RouteSheets routes={routes} stations={stations} />
          <p className="small-note">
            Shaded steps belong to that route only. <Link href="/saudi">Compare every step side by side</Link>.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="activation-h">
        <div className="wrap split">
          <Photo
            name="cards"
            sizes="(min-width: 1376px) 600px, (min-width: 1000px) 46vw, 100vw"
            className="split__img split__img--wide"
          />
          <div className="split__body">
            <h2 id="activation-h">{activation.lead}</h2>
            <p className="lede">{activation.intro}</p>
            <Checklist items={activation.checklist} label="Activation checklist" />
            <Link className="more" href="/saudi/activation">
              How activation works
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--night pro" aria-labelledby="pro-h">
        <Photo name="folders" sizes="(min-width: 1000px) 54vw, 100vw" className="pro__art" focus="0% 40%" />
        <div className="wrap pro__body">
          <h2 id="pro-h">{proGro.lead}</h2>
          <p className="lede">{proGro.intro}</p>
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
        <div className="wrap pro__logos">
          <h3>Portals and authorities we deal with for you</h3>
          <LogoTiles
            ids={["qiwa", "muqeem", "absher-business", "jawazat", "balady", "hrsd"]}
            label="Government platforms"
          />
          <p className="small-note">{independenceLine}</p>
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

      <section className="section section--night guides-band" aria-labelledby="guides-h">
        <Photo name="books" sizes="(min-width: 1000px) 54vw, 100vw" className="guides-band__art" focus="50% 50%" />
        <div className="wrap guides-band__body">
          <h2 id="guides-h">Read up before you write to us.</h2>
          <p className="lede">
            Plain-English guides to how each part of a Saudi setup works today, checked against the official sources.
          </p>
          <ul className="lines">
            {guides.slice(0, 5).map((g) => (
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
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2 id="faq-h">Questions people ask first</h2>
            <p className="muted">
              More in the <Link href="/resources/faqs">full list of questions</Link>.
            </p>
          </div>
          <FaqList items={faqs.slice(0, 6)} />
        </div>
      </section>

      <CtaBand business={business} />
    </>
  );
}
