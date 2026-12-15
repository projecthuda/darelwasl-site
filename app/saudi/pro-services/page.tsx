import { CircleLine } from "@/components/CircleLine";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { getBusiness, getProGro } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, serviceGraph } from "@/lib/seo";

const description =
  "PRO and GRO services in Saudi Arabia: renewals, government portals, employee registrations and visas, and company changes, tracked in one calendar.";

export const metadata = pageMetadata({ title: "PRO/GRO Services in Saudi Arabia", description, path: "/saudi/pro-services" });

export default async function ProPage() {
  const [p, business] = await Promise.all([getProGro(), getBusiness()]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: "PRO/GRO services", path: "/saudi/pro-services" },
  ];
  return (
    <>
      <JsonLd
        graph={[
          serviceGraph({ name: "PRO/GRO services in Saudi Arabia", description, path: "/saudi/pro-services", serviceType: "Government relations (PRO/GRO)" }),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero
        trail={trail}
        title="PRO/GRO services: renewals, portals and government tasks"
        lede={p.intro}
        tag={
          <span className="line-tag">
            <span className="roundel" data-line="purple" aria-hidden="true" />
            The circle line
          </span>
        }
      />

      <section className="section section--navy">
        <div className="wrap circle-wrap">
          <CircleLine areas={p.areas} />
          <div>
            <h2>What we handle</h2>
            <ul className="areas">
              {p.areas.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </li>
              ))}
            </ul>
            <ol className="steps-inline">
              {p.steps.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap twocol">
          <div className="stack">
            <h2>What we need from you</h2>
            <p className="muted">{p.note}</p>
          </div>
          <ul className="bullets">
            {p.needFromYou.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand business={business} heading="Hand us the renewals and portals. Keep running your business." />
    </>
  );
}
