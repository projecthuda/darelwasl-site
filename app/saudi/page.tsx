import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RouteMap } from "@/components/RouteMap";
import { CtaBand, RouteTimetable } from "@/components/Sections";
import { getActivation, getBusiness, getIntake, getRoutes, getStations } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, serviceGraph } from "@/lib/seo";

const title = "Business Setup Routes in Saudi Arabia";
const description =
  "Compare the three ways to set up a company in Saudi Arabia: foreign investor (MISA), entrepreneur and GCC national. Every step, and what to prepare.";

export const metadata = pageMetadata({ title, description, path: "/saudi" });

export default async function SaudiHub() {
  const [routes, stations, business, intake, activation] = await Promise.all([
    getRoutes(),
    getStations(),
    getBusiness(),
    getIntake(),
    getActivation(),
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
        title="Business setup in Saudi Arabia: three routes, one network"
        lede="Every setup starts with a first call and a written requirements checklist. The route after that depends on who owns the company. All three routes meet at commercial registration and run on through activation to open for business."
      />

      <section className="section" style={{ paddingBlockStart: 40 }}>
        <div className="wrap">
          <RouteMap routes={routes} stations={stations} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="section-head">
            <h2>Compare the routes</h2>
          </div>
          <RouteTimetable routes={routes} />
        </div>
      </section>

      <section className="section">
        <div className="wrap twocol">
          <div className="stack">
            <h2>Before the first call</h2>
            <p className="lede">
              The fastest setups start with clean inputs. Have these ready and the first call turns straight into your
              written checklist.
            </p>
          </div>
          <ul className="ticks">
            {intake.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section rule-top">
        <div className="wrap twocol">
          <div className="stack">
            <h2>After the licence</h2>
            <p className="lede">{activation.intro}</p>
            <p>
              <Link href="/saudi/activation">Activation in detail</Link>
            </p>
          </div>
          <ul className="ticks">
            {activation.checklist.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="note-box" style={{ background: "var(--paper)" }}>
            {business.disclaimer}
          </div>
        </div>
      </section>

      <CtaBand business={business} />
    </>
  );
}
