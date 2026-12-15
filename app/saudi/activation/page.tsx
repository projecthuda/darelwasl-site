import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { getActivation, getBusiness } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, serviceGraph } from "@/lib/seo";

const description =
  "Company activation in Saudi Arabia after the licence: National Address, ZATCA, GOSI, Chamber of Commerce, portals and banking, in the right order.";

export const metadata = pageMetadata({
  title: "Company Activation in Saudi Arabia",
  description,
  path: "/saudi/activation",
});

export default async function ActivationPage() {
  const [a, business] = await Promise.all([getActivation(), getBusiness()]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: "Activation", path: "/saudi/activation" },
  ];
  return (
    <>
      <JsonLd
        graph={[
          serviceGraph({ name: "Company activation and compliance", description, path: "/saudi/activation", serviceType: "Company activation" }),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero trail={trail} title={a.lead} lede={a.intro} />

      <section className="section">
        <div className="wrap twocol">
          <div>
            <h2>Typical activation checklist</h2>
            <p className="muted" style={{ marginBlockStart: 12 }}>
              Case by case. Details vary by activity and entity type.
            </p>
            <ul className="ticks" style={{ marginBlockStart: 24 }}>
              {a.checklist.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="stack-lg">
            <div>
              <h2>Common causes of delay</h2>
              <ul className="ticks ticks--plain" style={{ marginBlockStart: 24 }}>
                {a.delays.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>What you get</h2>
              <ul className="bullets" style={{ marginBlockStart: 16 }}>
                {a.youGet.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand business={business} heading="Licence issued but not trading yet? We'll sequence the rest." />
    </>
  );
}
