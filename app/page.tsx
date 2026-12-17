import Link from "next/link";
import { preload } from "react-dom";
import { RouteMap } from "@/components/RouteMap";
import { CircleLine } from "@/components/CircleLine";
import { JsonLd } from "@/components/JsonLd";
import { Photo, photoSrcSet } from "@/components/Photo";
import { LineBand } from "@/components/PageHero";
import { SetupPlanner } from "@/components/SetupPlanner";
import { ArrowIcon, ServiceIcon } from "@/components/Icons";
import { CtaBand, FaqList, MiniLine, Spur, Testimonials } from "@/components/Sections";
import {
  getActivation,
  getAuthorities,
  getBusiness,
  getConnectingServices,
  getFaqs,
  getProGro,
  getRoutes,
  getStations,
  getTestimonials,
} from "@/lib/content";
import { faqGraph, pageMetadata } from "@/lib/seo";
import { asset } from "@/lib/deploy";

export const metadata = pageMetadata({
  title: "Business Setup in Saudi Arabia | Dar El Wasl",
  description:
    "Set up a company in Saudi Arabia as a foreign investor, entrepreneur or GCC national. See every step of your route and get a written requirements checklist.",
  path: "/",
  absoluteTitle: true,
});

const HERO_SIZES = "100vw";

const reasons = [
  {
    title: "Checklist before cost",
    detail: "A written list of the documents and steps for your case, before you spend time or money.",
  },
  {
    title: "Ownership confirmed first",
    detail: "We check whether your activity allows 100% foreign ownership, and on what conditions, before execution.",
  },
  {
    title: "Every step confirmed",
    detail: "Registrations run in the right order, and you get a confirmation as each one is done.",
  },
  {
    title: "Ready when you are abroad",
    detail: "Most of the process can be prepared remotely. Some steps may need you in person, depending on your case.",
  },
];

export default async function Home() {
  preload(asset("/img/kafd-night-1280.avif"), {
    as: "image",
    type: "image/avif",
    fetchPriority: "high",
    imageSrcSet: photoSrcSet("kafd-night", "avif"),
    imageSizes: HERO_SIZES,
  });

  const [business, routes, stations, activation, proGro, connecting, faqs, testimonials, authorities] =
    await Promise.all([
      getBusiness(),
      getRoutes(),
      getStations(),
      getActivation(),
      getProGro(),
      getConnectingServices(),
      getFaqs(),
      getTestimonials(),
      getAuthorities(),
    ]);

  const services = [
    {
      icon: "setup" as const,
      title: "Company setup",
      detail:
        "Foreign investor (MISA), entrepreneur and GCC national routes, from the first call to your commercial registration.",
      href: "/saudi",
    },
    { icon: "activation" as const, title: "Activation", detail: activation.intro, href: "/saudi/activation" },
    {
      icon: "pro" as const,
      title: "PRO/GRO services",
      detail: "Renewals, government portals, employees and visas, and company changes, confirmed task by task.",
      href: "/saudi/pro-services",
    },
    ...connecting.map((c) => ({
      icon: (c.id === "trademarks" ? "trademark" : c.id === "residency" ? "residency" : "attest") as
        | "trademark"
        | "residency"
        | "attest",
      title: c.title,
      detail: c.summary,
      href: `/saudi/more-services#${c.id}`,
    })),
  ];

  return (
    <>
      <JsonLd graph={[faqGraph(faqs.slice(0, 6), "/")]} />

      <section className="xhero" aria-labelledby="hero-h">
        <Photo name="kafd-night" sizes={HERO_SIZES} priority decorative className="xhero__bg" focus="68% 40%" />
        <div className="wrap xhero__grid">
          <div className="xhero__copy">
            <h1 id="hero-h">
              Business setup in Saudi Arabia, <span>from first call to open for business.</span>
            </h1>
            <p className="xhero__lede">
              For foreign investors, entrepreneurs and GCC nationals. We confirm your route, hand you a written
              checklist, and handle every registration from MISA to activation, then the PRO/GRO work that follows.
            </p>
            <div className="xhero__actions">
              <Link className="btn btn--outline-light btn--lg" href="#routes">
                Compare the setup routes
                <ArrowIcon />
              </Link>
            </div>
            <ul className="xhero__facts">
              <li>
                <strong>Written checklist</strong>
                <span>before you spend time or money</span>
              </li>
              <li>
                <strong>Ownership confirmed</strong>
                <span>whether your activity allows 100% foreign ownership</span>
              </li>
              <li>
                <strong>Three languages</strong>
                <span>English, Arabic and Urdu</span>
              </li>
            </ul>
          </div>
          <SetupPlanner />
        </div>
        <LineBand />
      </section>

      <section className="auth" aria-labelledby="auth-h">
        <div className="wrap auth__row">
          <div className="auth__head">
            <h2 id="auth-h">Registrations we prepare and follow up</h2>
            <p>Dar El Wasl is an independent firm, not affiliated with these authorities.</p>
          </div>
          <ul className="auth__list">
            {authorities.map((a) => (
              <li key={a.name}>
                <span className="auth__ar" lang="ar" dir="rtl">
                  {a.nameAr}
                </span>
                <span className="auth__en">{a.short ?? a.name}</span>
                <span className="auth__what">{a.what}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="routes" aria-labelledby="routes-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="routes-h">Three setup routes. One of them is yours.</h2>
            <p className="lede">
              The route depends on who owns the company. We confirm it against your activities at the first call, and
              all three meet at commercial registration.
            </p>
          </div>
          <ul className="route-cards">
            {routes.map((r) => (
              <li key={r.slug} className="route-card" data-line={r.color}>
                <div className="route-card__line">
                  <MiniLine route={r} />
                </div>
                <h3>
                  <Link href={`/saudi/${r.slug}`}>{r.line}</Link>
                </h3>
                <p>{r.summary}</p>
                <dl>
                  <dt>Key registration</dt>
                  <dd>{r.registration}</dd>
                </dl>
                <ul className="route-card__who">
                  {r.forWho.slice(0, 2).map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <span className="route-card__more" aria-hidden="true">
                  See the full route
                  <ArrowIcon />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="map-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="map-h">See every stop before you start.</h2>
            <p className="lede">
              Pick your line. Each stop is a step we handle, and the interchanges are where the routes share the same
              registrations.
            </p>
          </div>
          <div className="map-card">
            <RouteMap routes={routes} stations={stations} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="svc-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="svc-h">Services for every stage of your company.</h2>
            <p className="lede">From the first registration to the renewals years later, with one team that knows your file.</p>
          </div>
          <ul className="svc-grid">
            {services.map((s) => (
              <li key={s.title}>
                <span className="svc-grid__icon">
                  <ServiceIcon kind={s.icon} />
                </span>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
                <p>{s.detail}</p>
                <span className="svc-grid__more" aria-hidden="true">
                  Learn more
                  <ArrowIcon />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="split" aria-labelledby="why-h">
        <div className="split__media">
          <Photo name="kafd-metro" sizes="(min-width: 960px) 50vw, 100vw" className="split__photo" focus="45% 40%" />
        </div>
        <div className="split__body">
          <h2 id="why-h">A setup partner that puts everything in writing.</h2>
          <p className="lede">
            Most setup problems come from steps done out of order or details nobody wrote down. We work the other way
            round.
          </p>
          <ul className="why">
            {reasons.map((r, i) => (
              <li key={r.title}>
                <span className="why__n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="activation-h">
        <div className="wrap twocol">
          <div className="stack sticky-col">
            <h2 id="activation-h">{activation.lead}</h2>
            <p className="lede">{activation.intro}</p>
            <p>
              <Link className="link-arrow" href="/saudi/activation">
                How activation works
                <ArrowIcon />
              </Link>
            </p>
          </div>
          <div className="panel stack-lg">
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
            <p className="lede mt-16">{proGro.intro}</p>
            <ul className="areas">
              {proGro.areas.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-32">
              <Link className="link-arrow" href="/saudi/pro-services">
                PRO/GRO services in detail
                <ArrowIcon />
              </Link>
            </p>
          </div>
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
