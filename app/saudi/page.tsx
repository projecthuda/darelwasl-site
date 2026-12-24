import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Logo } from "@/components/Logo";
import { RouteCompare } from "@/components/RouteCompare";
import { Checklist, CtaBand } from "@/components/Sections";
import { getActivation, getAuthorities, getBusiness, getIntake, getRoutes, getStations } from "@/lib/content";
import { independenceLine } from "@/lib/logos";
import { breadcrumbGraph, pageMetadata, serviceGraph } from "@/lib/seo";

const title = "Business Setup Routes in Saudi Arabia";
const description =
  "Compare the three ways to set up a company in Saudi Arabia: foreign investor (MISA), entrepreneur and GCC national. Every step, and what to prepare.";

export const metadata = pageMetadata({ title, description, path: "/saudi" });

export default async function SaudiHub() {
  const [routes, stations, business, intake, activation, authorities] = await Promise.all([
    getRoutes(),
    getStations(),
    getBusiness(),
    getIntake(),
    getActivation(),
    getAuthorities(),
  ]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
  ];

  return (
    <>
      <JsonLd
        graph={[
          serviceGraph({
            name: "Business setup in Saudi Arabia",
            description,
            path: "/saudi",
            serviceType: "Business setup",
          }),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero
        trail={trail}
        title="Business setup in Saudi Arabia: three routes"
        lede="Every setup starts with a first call and a written requirements checklist. The route after that depends on who owns the company. All three lead to commercial registration, then activation and opening for business."
        image="jeddah-port"
        focus="52% 60%"
      />

      <section className="section section--sky">
        <div className="wrap">
          <div className="section-head">
            <h2>Every step, route by route</h2>
          </div>
          <RouteCompare routes={routes} stations={stations} />
          <p className="small-note">{business.disclaimer}</p>
          <p className="mt-24">
            Every stage explained, with the 2025 rule changes:{" "}
            <Link href="/guides/company-setup-saudi-arabia">how to set up a company in Saudi Arabia</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>The authorities you will deal with</h2>
            <p className="lede">
              We prepare and submit on your behalf, and tell you what each one needs before it asks.
            </p>
          </div>
          <ul className="authorities">
            {authorities.map((a) => (
              <li key={a.name}>
                {a.logo ? (
                  <div className="authorities__mark">
                    <Logo id={a.logo} />
                  </div>
                ) : (
                  <div className="authorities__mark authorities__mark--text" lang="ar" dir="rtl">
                    {a.nameAr}
                  </div>
                )}
                <p className="authorities__en">
                  {a.name}
                  {a.short ? ` (${a.short})` : ""}
                </p>
                {a.logo && (
                  <p className="authorities__ar" lang="ar" dir="rtl">
                    {a.nameAr}
                  </p>
                )}
                <p className="authorities__what">{a.what}</p>
              </li>
            ))}
          </ul>
          <p className="small-note">{independenceLine}</p>
        </div>
      </section>

      <section className="section section--sky">
        <div className="wrap twocol">
          <div className="stack">
            <h2>Before the first call</h2>
            <p className="lede">
              Clean inputs keep a setup moving. Have these ready and the first call turns straight into your written
              checklist.
            </p>
            <Link className="more" href="/guides/document-attestation-saudi-arabia">
              Apostille or embassy: document attestation
              <ArrowIcon />
            </Link>
          </div>
          <Checklist items={intake} label="What to have ready" todo />
        </div>
      </section>

      <section className="section">
        <div className="wrap twocol">
          <div className="stack">
            <h2>After the CR</h2>
            <p className="lede">{activation.intro}</p>
            <ul className="link-list">
              <li>
                <Link href="/saudi/activation">
                  Activation in detail
                  <ArrowIcon />
                </Link>
              </li>
              <li>
                <Link href="/guides/saudi-government-portals">
                  The government portals, explained
                  <ArrowIcon />
                </Link>
              </li>
            </ul>
          </div>
          <Checklist items={activation.checklist} label="Activation checklist" logos={false} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
