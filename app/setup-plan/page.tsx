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
  "Answer four questions and see your own steps and document checklist for setting up a company in Saudi Arabia. Free, with no email or phone number.";

export const metadata = pageMetadata({
  title: "Saudi Company Setup Checklist: Steps and Documents",
  description,
  path: "/setup-plan",
});

export default async function SetupPlanPage() {
  const activities = await getActivities();
  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup plan", path: "/setup-plan" },
  ];
  return (
    <>
      <JsonLd
        graph={[toolGraph({ name: "Setup plan", description, path: "/setup-plan" }), breadcrumbGraph(trail)]}
      />
      <PageHero
        trail={trail}
        title="Your steps and papers for a company in Jeddah"
        lede="Answer four questions. The plan changes as you answer: who you register with, which papers you need and what usually holds it up."
        compact
      />
      <section className="section section--sky" aria-label="Your setup plan">
        <PlanTool activities={activities.map(forPlan)} />
      </section>
      <section className="section">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Where the plan comes from</h2>
            <p className="muted">
              From the rules the authorities publish, listed here, and from our pages on{" "}
              <Link href="/saudi/licences">licences</Link>, which name their own sources. It does not know everything
              about your case. That is what the first call is for.
            </p>
          </div>
          <SourceList reviewed={planReviewed} sources={planSources} />
        </div>
      </section>
      <CtaBand
        heading="Shall we go through it together?"
        body="Message us your plan or just your idea. The first call takes 15 to 30 minutes, in English, Arabic or Urdu."
      />
    </>
  );
}
