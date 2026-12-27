import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RenewalsTool } from "@/components/Renewals";
import { CtaBand } from "@/components/Sections";
import { SourceList } from "@/components/Sources";
import { getGuide } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, toolGraph } from "@/lib/seo";

const description =
  "Type in the dates of your Saudi company and see the main renewals and filings of the next twelve months, ready for your phone’s calendar. Free, no sign-up.";

export const metadata = pageMetadata({
  title: "Company Renewal Dates in Saudi Arabia: Free Calendar",
  description,
  path: "/renewal-dates",
});

export default async function RenewalDatesPage() {
  const guide = (await getGuide("company-renewal-calendar-saudi-arabia"))!;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Renewal dates", path: "/renewal-dates" },
  ];
  return (
    <>
      <JsonLd
        graph={[toolGraph({ name: "Renewal dates", description, path: "/renewal-dates" }), breadcrumbGraph(trail)]}
      />
      <PageHero
        trail={trail}
        title="What does your company have to renew, and when?"
        lede="For companies that are already open. Type in a few dates, see the next twelve months, and put them in your phone’s calendar."
        compact
      />
      <section className="section section--sky" aria-label="Your renewal dates">
        <RenewalsTool built={new Date().toISOString().slice(0, 10)} />
      </section>
      <section className="section">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Where the dates come from</h2>
            <p className="muted">
              Each one is explained in the <Link href={`/guides/${guide.slug}`}>renewal calendar</Link>, with what
              happens if you are late.
            </p>
          </div>
          <SourceList reviewed={guide.reviewed} sources={guide.sources} />
        </div>
      </section>
      <CtaBand
        heading="Something already late?"
        body="Tell us what has run out and since when. We tell you what can still be put right, and in which order."
      />
    </>
  );
}
