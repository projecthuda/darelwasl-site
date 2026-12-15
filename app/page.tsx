import Link from "next/link";
import { RouteMap } from "@/components/RouteMap";
import { CircleLine } from "@/components/CircleLine";
import { JsonLd } from "@/components/JsonLd";
import { ConnectList, CtaBand, FaqList, RouteTimetable, Spur, Testimonials } from "@/components/Sections";
import {
  getActivation,
  getBusiness,
  getConnectingServices,
  getFaqs,
  getProGro,
  getRoutes,
  getStations,
  getTestimonials,
} from "@/lib/content";
import { faqGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Setup in Saudi Arabia | Dar El Wasl",
  description:
    "Set up a company in Saudi Arabia as a foreign investor, entrepreneur or GCC national. See every step of your route and get a written requirements checklist.",
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  const [business, routes, stations, activation, proGro, connecting, faqs, testimonials] =
    await Promise.all([
      getBusiness(),
      getRoutes(),
      getStations(),
      getActivation(),
      getProGro(),
      getConnectingServices(),
      getFaqs(),
      getTestimonials(),
    ]);

  return (
    <>
      <JsonLd graph={[faqGraph(faqs.slice(0, 6), "/")]} />

      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap">
          <h1 id="hero-h">Business setup in Saudi Arabia, from first call to open for business.</h1>
          <p className="lede">
            Pick your route and see every stop on it. We handle each one, and confirm whether your activity allows
            100% foreign ownership before you spend anything.
          </p>
          <RouteMap routes={routes} stations={stations} />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="compare-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="compare-h">Which setup route fits you?</h2>
            <p className="lede">
              The route depends on who owns the company. Overseas founders and foreign companies take the foreign
              investor route, founder-led startups may use the entrepreneur option, and GCC nationals go straight to
              formation.
            </p>
          </div>
          <RouteTimetable routes={routes} />
        </div>
      </section>

      <section className="section" aria-labelledby="activation-h">
        <div className="wrap twocol">
          <div className="stack sticky-col">
            <h2 id="activation-h">{activation.lead}</h2>
            <p className="lede">{activation.intro}</p>
            <p>
              <Link href="/saudi/activation">How activation works</Link>
            </p>
          </div>
          <div className="stack-lg">
            <Spur name="Activation" items={activation.checklist} />
            <div>
              <h3 className="subhead">Common causes of delay</h3>
              <ul className="ticks ticks--plain">
                {activation.delays.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="pro-h">
        <div className="wrap circle-wrap">
          <CircleLine areas={proGro.areas} />
          <div>
            <h2 id="pro-h">{proGro.lead}</h2>
            <p className="lede mt-16">
              {proGro.intro}
            </p>
            <ul className="areas">
              {proGro.areas.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-32">
              <Link href="/saudi/pro-services">PRO/GRO services in detail</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="connect-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="connect-h">Connecting services</h2>
            <p className="lede">Add these at any stop, during setup or long after you open.</p>
          </div>
          <ConnectList items={connecting} />
        </div>
      </section>

      <Testimonials items={testimonials} />

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2 id="faq-h">Questions people ask first</h2>
            <p className="muted">
              More in the <Link href="/resources/faqs">full FAQ</Link>.
            </p>
          </div>
          <FaqList items={faqs.slice(0, 6)} />
        </div>
      </section>

      <CtaBand business={business} />
    </>
  );
}
