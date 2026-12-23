import { LogoTiles } from "@/components/Logo";
import { independenceLine } from "@/lib/logos";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { getBusiness, getProGro } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, serviceGraph } from "@/lib/seo";

const description =
  "PRO and GRO services in Saudi Arabia: renewals, government portals, employee registrations and visas, and company changes, tracked in one calendar.";

export const metadata = pageMetadata({
  title: "PRO/GRO Services in Saudi Arabia",
  description,
  path: "/saudi/pro-services",
});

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
          serviceGraph({
            name: "PRO/GRO services in Saudi Arabia",
            description,
            path: "/saudi/pro-services",
            serviceType: "Government relations (PRO/GRO)",
          }),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero
        trail={trail}
        title="PRO/GRO services: renewals, portals and government tasks"
        lede={p.intro}
        image="folders"
        focus="46% 40%"
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What we handle</h2>
          </div>
          <ul className="promises">
            {p.areas.map((a) => (
              <li key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--sky">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>How it runs</h2>
            <p className="muted">{p.note}</p>
          </div>
          <ol className="steps">
            {p.steps.map((s) => (
              <li key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--night" aria-labelledby="platforms-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="platforms-h">Portals and authorities we deal with for you</h2>
          </div>
          <LogoTiles
            ids={["qiwa", "muqeem", "absher-business", "jawazat", "balady", "hrsd"]}
            label="Government platforms"
          />
          <p className="small-note">{independenceLine}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap twocol">
          <h2>What we need from you</h2>
          <ul className="bullets bullets--open">
            {p.needFromYou.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        business={business}
        heading="Hand us the renewals and portals. Keep running your business."
        body="Tell us your entity and what you want handled. We reply with a scope and what we need from you."
      />
    </>
  );
}
