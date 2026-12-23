import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Checklist, CtaBand } from "@/components/Sections";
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
          serviceGraph({
            name: "Company activation and compliance",
            description,
            path: "/saudi/activation",
            serviceType: "Company activation",
          }),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero trail={trail} title={a.lead} lede={a.intro} image="cards" focus="44% 50%" />

      <section className="section">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Typical activation checklist</h2>
            <p className="muted">Case by case. Details vary by activity and entity type.</p>
            <Link className="more" href="/guides/saudi-government-portals">
              The government portals, explained
              <ArrowIcon />
            </Link>
          </div>
          <Checklist items={a.checklist} label="Activation checklist" />
        </div>
      </section>

      <section className="section section--sky">
        <div className="wrap twocol">
          <div className="stack">
            <h2>Common causes of delay</h2>
            <ul className="bullets">
              {a.delays.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="stack">
            <h2>What you get</h2>
            <ul className="bullets">
              {a.youGet.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        business={business}
        heading="Licence issued but not trading yet? We’ll sequence the rest."
        body="Tell us where your company stands: licence issued, CR done, or partly set up. We reply with the steps left and what we need from you."
      />
    </>
  );
}
