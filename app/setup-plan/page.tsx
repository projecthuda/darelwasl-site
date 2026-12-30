import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PlanTool } from "@/components/Plan";
import { CtaBand } from "@/components/Sections";
import { SourceList } from "@/components/Sources";
import { planReviewed, planSources } from "@/content/plan";
import { getActivities } from "@/lib/content";
import { forPlan } from "@/lib/plan";
import { breadcrumbGraph, pageMetadata, toolGraph } from "@/lib/seo";

const description =
  "Which documents do you need to open a company in Saudi Arabia? Answer up to three short questions and see the list for your owner, country and activity.";

export const metadata = pageMetadata({
  title: "Documents Needed to Open a Company in Saudi Arabia",
  description,
  path: "/setup-plan",
});

export default async function PapersPage() {
  const activities = await getActivities();
  const trail = [
    { name: "Home", path: "/" },
    { name: "Papers you need", path: "/setup-plan" },
  ];
  return (
    <>
      <JsonLd
        graph={[toolGraph({ name: "Papers you need", description, path: "/setup-plan" }), breadcrumbGraph(trail)]}
      />
      <PageHero
        trail={trail}
        title="Papers you need to open a company in Jeddah"
        lede="Answer a few short questions and you see your own list."
        compact
      />
      <section className="section section--sky" aria-label="Papers you need">
        <PlanTool activities={activities.map(forPlan)} />
      </section>
      <section className="section">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Where the list comes from</h2>
            <p className="muted">
              From the rules the authorities publish, listed here, and from our pages on{" "}
              <Link href="/saudi/licences">licences</Link>. It is general information, not legal advice: we check it
              for your case on the first call.
            </p>
          </div>
          <SourceList reviewed={planReviewed} sources={planSources} />
        </div>
      </section>
      <CtaBand
        heading="Shall we go through it together?"
        body="Send us your list or just your idea. The first call takes 15 to 30 minutes, in English, Arabic or Urdu."
      />
    </>
  );
}
