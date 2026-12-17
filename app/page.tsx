import Link from "next/link";
import { FirstMessage } from "@/components/FirstMessage";
import { JsonLd } from "@/components/JsonLd";
import { LogoBand, LogoTiles } from "@/components/Logo";
import { Poster } from "@/components/Poster";
import { RouteCompare } from "@/components/RouteCompare";
import { Checklist, ConnectList, CtaBand, FaqList, Testimonials } from "@/components/Sections";
import {
  getActivation,
  getBusiness,
  getConnectingServices,
  getFaqs,
  getIntake,
  getProGro,
  getRoutes,
  getHowWeWork,
  getStations,
  getTestimonials,
} from "@/lib/content";
import { asset } from "@/lib/deploy";
import { independenceLine } from "@/lib/logos";
import { faqGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Setup in Saudi Arabia | Dar El Wasl",
  description:
    "Set up a company in Saudi Arabia as a foreign investor, entrepreneur or GCC national, with one adviser on WhatsApp. See every step on your route and get a written requirements checklist.",
  path: "/",
  absoluteTitle: true,
});

export default async function Home() {
  const [business, routes, stations, activation, proGro, connecting, faqs, testimonials, intake, howWeWork] =
    await Promise.all([
      getBusiness(),
      getRoutes(),
      getStations(),
      getActivation(),
      getProGro(),
      getConnectingServices(),
      getFaqs(),
      getTestimonials(),
      getIntake(),
      getHowWeWork(),
    ]);

  return (
    <>
      <JsonLd graph={[faqGraph(faqs.slice(0, 6), "/")]} />

      <section className="first" aria-labelledby="hero-h">
        <div className="wrap">
          <h1 id="hero-h">Company setup in Saudi Arabia, with one adviser on WhatsApp.</h1>
        </div>
        <FirstMessage />
      </section>

      <div className="hero-photo hero-photo--tint">
        <div className="wrap">
          <Poster name="kafd-metro" focus="50% 42%" priority />
        </div>
      </div>

      <LogoBand />

      <section className="section" aria-labelledby="reply-h">
        <div className="wrap reply">
          <div className="reply__intro">
            <h2 id="reply-h">A person reads it and writes back with your checklist.</h2>
            <p className="lede">
              You deal with one adviser, on WhatsApp, from the first message to the day you open for business. Before
              you spend anything, we confirm whether your activity allows 100% foreign ownership and on what conditions.
            </p>
            <ol className="steps steps--compact">
              {howWeWork.map((s) => (
                <li key={s.title}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="reply__example">
            <div className="letter">
              <p className="letter__from">
                <img src={asset("/mark-light.svg")} alt="" width={28} height={25} />
                {business.name}
              </p>
              <div className="letter__body">
                <p>Hello, and thank you for your message.</p>
                <p>
                  A foreign-owned business takes the foreign investor route: investment registration with MISA first,
                  then your commercial registration. Some activities have extra conditions, so we check yours on the
                  first call.
                </p>
                <p>To prepare your checklist, please send:</p>
                <ul>
                  {intake.slice(0, 4).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p>When suits you for a 15 to 30 minute call?</p>
              </div>
            </div>
            <figcaption>An example of a first reply. Yours depends on your activity and ownership.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--tint" id="routes" aria-labelledby="routes-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="routes-h">Three routes to a Saudi company.</h2>
            <p className="lede">
              Your route depends on who owns the company. All three lead to commercial registration, and we confirm
              yours against your activities on the first call.
            </p>
          </div>
          <RouteCompare routes={routes} stations={stations} />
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
            <Checklist items={activation.checklist} label="Activation checklist" />
            <div>
              <h3 className="subhead">Common causes of delay</h3>
              <ul className="bullets">
                {activation.delays.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="pro-h">
        <div className="wrap twocol">
          <div className="stack">
            <h2 id="pro-h">{proGro.lead}</h2>
            <p className="lede">{proGro.intro}</p>
            <p>
              <Link href="/saudi/pro-services">PRO/GRO services in detail</Link>
            </p>
          </div>
          <div className="stack-lg">
            <ul className="areas">
              {proGro.areas.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </li>
              ))}
            </ul>
            <div>
              <h3 className="subhead">Portals and authorities we deal with for you</h3>
              <LogoTiles
                ids={["qiwa", "muqeem", "absher-business", "jawazat", "balady", "hrsd"]}
                label="Government platforms"
              />
              <p className="small-note">{independenceLine}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="more-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="more-h">Other services along the way.</h2>
            <p className="lede">Documents, brand protection and residency, handled alongside your company setup.</p>
          </div>
          <ConnectList items={connecting} />
        </div>
      </section>

      <Testimonials items={testimonials} />

      {/* With reviews on the tint between them, the questions sit on white; without them, on the tint. */}
      <section className={testimonials.length ? "section" : "section section--tint"} aria-labelledby="faq-h">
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
