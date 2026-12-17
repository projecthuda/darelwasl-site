import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand, Spur } from "@/components/Sections";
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
      <PageHero trail={trail} title={a.lead} lede={a.intro} photo="kafd-metro" />

      <section className="section">
        <div className="wrap twocol">
          <div>
            <h2>Typical activation checklist</h2>
            <p className="muted mt-16">
              Case by case. Details vary by activity and entity type.
            </p>
            <div className="mt-32">
              <Spur name="Activation" items={a.checklist} />
            </div>
          </div>
          <div className="stack-lg">
            <div>
              <h2>Common causes of delay</h2>
              <ul className="ticks ticks--plain mt-24">
                {a.delays.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>What you get</h2>
              <ul className="bullets mt-16">
                {a.youGet.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        business={business}
        heading="Licence issued but not trading yet? We'll sequence the rest."
        body="Tell us where your company stands: licence issued, CR done, or partly set up. We reply with the steps left and what we need from you."
      />
    </>
  );
}
