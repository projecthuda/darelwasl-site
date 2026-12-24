import Link from "next/link";
import { EstimateForm } from "@/components/Estimate";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/Sections";
import { PageHero } from "@/components/PageHero";
import { getActivities, getIncluded } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, serviceGraph } from "@/lib/seo";

const description =
  "What does it cost to set up a company in Saudi Arabia? Answer a few questions about your owners, activity and staff, and an adviser sends you an estimate.";

export const metadata = pageMetadata({
  title: "Cost of Setting Up a Company in Saudi Arabia",
  description,
  path: "/cost-estimate",
});

/** What moves the cost, from the services and guides on this site. No amounts: they depend on the case. */
const factors = [
  {
    title: "Who owns the company",
    detail:
      "A foreign owner registers the investment with MISA first. Every foreign owner also adds documents to attest and translate. GCC nationals skip the foreign investment steps.",
  },
  {
    title: "What the company does",
    detail:
      "Some activities need a minimum capital, a Saudi partner or approval from a sector regulator. Each one is a separate step.",
  },
  {
    title: "The legal form",
    detail: "An LLC, a branch and a regional headquarters ask for different documents and carry different duties.",
  },
  {
    title: "How many people you hire",
    detail: "Work visas, permits, residence permits and health insurance are counted per person, and renewed.",
  },
  {
    title: "Your office",
    detail: "Your address has to match your activity and city. A registered lease comes before several registrations.",
  },
  {
    title: "What you hand to us",
    detail: "Setup on its own, setup with activation, or everything including PRO/GRO after you open.",
  },
];

export default async function CostEstimatePage() {
  const [activities, { chargedByOthers }] = await Promise.all([getActivities(), getIncluded()]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Cost estimate", path: "/cost-estimate" },
  ];
  return (
    <>
      <JsonLd
        graph={[
          serviceGraph({
            name: "Company setup cost estimate",
            description,
            path: "/cost-estimate",
            serviceType: "Business setup",
          }),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero
        trail={trail}
        title="What does it cost to set up a company in Saudi Arabia?"
        lede="It depends on your owners, your activity and how many people you hire. Answer what you can below and send it on WhatsApp. An adviser reads it and replies with an estimate for your case."
        image="kafd-night"
        focus="62% 40%"
        compact
      />
      <section className="section section--sky" aria-label="Your estimate">
        <div className="wrap">
          <EstimateForm activities={activities.map((a) => a.name)} />
        </div>
      </section>
      <section className="section">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>What decides the cost</h2>
            <p className="muted">
              We don’t publish a price list, because two companies with the same activity can need different steps. Your
              written scope and estimate follow the first call.
            </p>
          </div>
          <dl className="factors">
            {factors.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section section--sky">
        <div className="wrap">
          <div className="section-head">
            <h2>What others charge</h2>
            <p className="lede">
              These go to the authority or supplier, not to us. We tell you which ones apply to your case.
            </p>
          </div>
          <ul className="promises">
            {chargedByOthers.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-32">
            See <Link href="/saudi/whats-included">what each of our services includes</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        heading="Rather talk it through?"
        body="Message us what you want to open. The first call takes 15 to 30 minutes, and you get a written checklist after it."
      />
    </>
  );
}
