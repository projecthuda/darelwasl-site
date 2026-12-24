import Link from "next/link";
import { ActivityIndex } from "@/components/Activities";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { getActivities } from "@/lib/content";
import { activityListGraph, breadcrumbGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Licences in Saudi Arabia by Activity",
  description:
    "Trading, contracting, industrial, professional, real estate, healthcare and more: what foreign owners need for each business licence in Saudi Arabia.",
  path: "/saudi/licences",
});

export default async function LicencesPage() {
  const activities = await getActivities();
  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: "Licences and industries", path: "/saudi/licences" },
  ];
  return (
    <>
      <JsonLd graph={[activityListGraph(activities), breadcrumbGraph(trail)]} />
      <PageHero
        trail={trail}
        title="Business licences in Saudi Arabia, by activity"
        lede="What you need depends on what you do. Pick your activity to see who can own the company, who has to approve it and what to have ready."
        image="jeddah-industry"
        focus="34% 50%"
      />
      <section className="section section--sky">
        <div className="wrap">
          <ActivityIndex items={activities} as="h2" />
        </div>
      </section>
      <section className="section">
        <div className="wrap twocol">
          <h2>Licence or registration?</h2>
          <div className="stack">
            <p>
              People still ask for a “MISA licence”. Since the Investment Law of 2025, a foreign investor registers with
              the Ministry of Investment instead, and the rules of each activity apply on top. Some activities then need
              a licence from their own regulator, such as the Ministry of Health or the Transport General Authority.
            </p>
            <p>
              <Link href="/guides/misa-investment-registration">What replaced the MISA licence</Link>, and{" "}
              <Link href="/guides/foreign-ownership-saudi-arabia">which activities a foreigner can own in full</Link>.
            </p>
          </div>
        </div>
      </section>
      <CtaBand
        image="jeddah-port"
        heading="Activity not on the list?"
        body="Tell us what you want to do in one or two lines. We match it to the official activity list and tell you what it needs."
      />
    </>
  );
}
