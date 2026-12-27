import Link from "next/link";
import { ActivityIndex } from "@/components/Activities";
import { ClientPeek } from "@/components/ClientPage";
import { ClientStrip } from "@/components/Clients";
import { ArrowIcon, ChatIcon, DownloadIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { LogoBand } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { PlanShort } from "@/components/Plan";
import { RouteCards } from "@/components/RouteCards";
import { CtaBand, FaqList, Testimonials } from "@/components/Sections";
import {
  getActivities,
  getClients,
  getFaqs,
  getGuides,
  getHowWeWork,
  getNav,
  getRoutes,
  getTestimonials,
} from "@/lib/content";
import { asset } from "@/lib/deploy";
import { guidePdf } from "@/lib/downloads";
import { faqGraph, pageMetadata } from "@/lib/seo";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Business Setup in Jeddah, Saudi Arabia | Wasl Arabia",
  description:
    "Business setup consultants in Jeddah, Saudi Arabia: MISA registration, commercial registration, licences, activation and PRO/GRO for foreign and GCC owners.",
  path: "/",
  absoluteTitle: true,
});

/** The guides people search for most, linked from the home page. */
const HOME_GUIDES = [
  "company-setup-saudi-arabia",
  "company-setup-jeddah",
  "foreign-ownership-saudi-arabia",
  "business-bank-account-saudi-arabia",
  "investor-visa-saudi-arabia",
];

/** A picture that takes half the page on a wide screen and the text column on a narrow one. */
const HALF = "(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw";

export default async function Home() {
  const [routes, activities, clients, faqs, testimonials, howWeWork, guides, nav] = await Promise.all([
    getRoutes(),
    getActivities(),
    getClients(),
    getFaqs(),
    getTestimonials(),
    getHowWeWork(),
    getGuides(),
    getNav(),
  ]);
  const afterSetup = nav.menus.find((m) => m.id === "services")!.groups[0].items;

  return (
    <>
      <JsonLd graph={[faqGraph(faqs.slice(0, 4), "/")]} />

      <section className="hero hero--home" aria-labelledby="hero-h">
        <div className="hero__text">
          <h1 id="hero-h">Business setup consultants in Jeddah</h1>
          <p className="lede">
            Company registration, licences and government paperwork, handled for you by one adviser on WhatsApp.
          </p>
          <div className="hero__actions">
            <a className="btn btn--wa btn--lg" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
              <ChatIcon />
              <span>
                <span className="wide">Message us on </span>WhatsApp
              </span>
            </a>
            <Link className="btn btn--ghost btn--lg" href="/setup-plan">
              My setup plan
            </Link>
          </div>
        </div>
        <Photo
          name="jeddah-coast"
          phone="jeddah-coast-strip"
          sizes="(min-width: 1000px) 82vw, 100vw"
          priority
          className="hero__photo"
          focus="30% 16%"
        />
      </section>

      <ClientStrip {...clients} />

      <section className="section section--sky" id="routes" aria-labelledby="routes-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="routes-h">Company setup, by type of owner</h2>
            <p className="lede">
              Before you spend anything, we confirm whether your activity allows 100% foreign ownership and on what
              conditions. <Link href="/saudi">Compare the three routes</Link>.
            </p>
          </div>
          <RouteCards routes={routes} />
        </div>
      </section>

      <section className="section" id="licences" aria-labelledby="licences-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="licences-h">Licences and industries we set up</h2>
            <p className="lede">
              Each activity has its own rules on ownership, capital and approvals. Find yours and see what it needs.
            </p>
          </div>
          <ActivityIndex items={activities} short />
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="how-h">
        <div className="wrap how">
          <div>
            <h2 id="how-h">How it works</h2>
            <ol className="steps">
              {howWeWork.map((s) => (
                <li key={s.title}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link className="more" href="/saudi/whats-included">
              What’s included in each service
              <ArrowIcon />
            </Link>
          </div>
          <div className="how__side">
            <ClientPeek />
            <Link className="more" href="/client-page">
              Try a client’s page
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--night" id="plan" aria-labelledby="plan-h">
        <div className="wrap ask">
          <div className="ask__text">
            <h2 id="plan-h">Your setup plan, in one minute</h2>
            <p className="lede">
              Answer four questions and see your own steps, the papers to collect and what usually holds it up. We do
              not ask for your name, email or phone.
            </p>
          </div>
          <PlanShort activities={activities.map(({ slug, name }) => ({ slug, name }))} />
        </div>
      </section>

      <section className="section section--sky" aria-labelledby="after-h">
        <div className="wrap split split--end">
          <div className="split__head">
            <h2 id="after-h">After registration, we stay with you</h2>
            <p className="lede">
              Most delays come after the commercial registration. We finish the setup, then handle the renewals and
              government tasks for as long as you want. Already open? See{" "}
              <Link href="/renewal-dates">what you have to renew, and when</Link>.
            </p>
          </div>
          <Photo
            name="jeddah-city"
            sizes={HALF}
            className="split__img split__img--wide"
            focus="40% 60%"
            decorative
          />
          <div className="split__body">
            <ul className="link-list link-list--detail">
              {afterSetup.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>
                    <span>
                      {s.label}
                      <small>{s.detail}</small>
                    </span>
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <LogoBand />

      <Testimonials items={testimonials} />

      <section className="section section--night" aria-labelledby="guides-h">
        <div className="wrap split">
          <div className="split__head">
            <h2 id="guides-h">Take the booklet with you</h2>
            <p className="lede">
              Opening a company in Jeddah: {guidePdf.pages} pages made for a phone screen. They follow one company
              from the first decision to the end of its first year. Free, with no form to fill in.
            </p>
            <a className="btn btn--light btn--lg" href={asset(guidePdf.file)} download>
              <DownloadIcon />
              Download the PDF ({guidePdf.size.replace(" ", "\u00a0")})
            </a>
          </div>
          <Photo name="booklet" sizes={HALF} className="split__img split__img--whole" />
          <div className="split__body">
            <h3 className="wide">More detail on the site</h3>
            <ul className="lines wide">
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
