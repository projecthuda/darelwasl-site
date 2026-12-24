import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { IncludedTable } from "@/components/Included";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { getIncluded, getServices } from "@/lib/content";
import { breadcrumbGraph, pageMetadata } from "@/lib/seo";

const description =
  "What Wasl Arabia’s company setup, activation and PRO/GRO services in Saudi Arabia include, line by line, what others charge, and what we need from you.";

export const metadata = pageMetadata({
  title: "What Our Saudi Company Setup Service Includes",
  description,
  path: "/saudi/whats-included",
});

export default async function IncludedPage() {
  const [{ plans, groups, chargedByOthers }, services] = await Promise.all([getIncluded(), getServices()]);
  // Activation and PRO/GRO are columns of the table above.
  const extras = services.filter((x) => x.slug !== "activation" && x.slug !== "pro-services");
  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: "What’s included", path: "/saudi/whats-included" },
  ];
  return (
    <>
      <JsonLd graph={[breadcrumbGraph(trail)]} />
      <PageHero
        trail={trail}
        title="What’s included, line by line"
        lede="Take company setup on its own, add activation, or hand us the government work after you open as well. Your written scope lists exactly these lines for your case."
      />
      <section className="section section--sky">
        <div className="wrap">
          <IncludedTable plans={plans} groups={groups} />
          <p className="small-note">
            Already registered? <Link href="/saudi/activation">Activation</Link> and{" "}
            <Link href="/saudi/pro-services">PRO/GRO services</Link> can each be taken on their own. The scope depends
            on your activity, your size and the portals you use.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap twocol">
          <div className="stack">
            <h2>Added when you need them</h2>
            <ul className="link-list">
              {extras.map((s) => (
                <li key={s.slug}>
                  <Link href={`/saudi/${s.slug}`}>
                    {s.name}
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="stack">
            <h2>Charged by others</h2>
            <dl className="factors">
              {chargedByOthers.map((c) => (
                <div key={c.title}>
                  <dt>{c.title}</dt>
                  <dd>{c.detail}</dd>
                </div>
              ))}
            </dl>
            <Link className="more" href="/cost-estimate">
              Get an estimate for your case
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
      <CtaBand
        heading="Not sure how much you need?"
        body="Tell us where your company stands today. We reply with the lines that apply to you and what we need to start."
      />
    </>
  );
}
