import Link from "next/link";
import { formatDate } from "@/components/Guide";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { getBusiness, getGuides } from "@/lib/content";
import { breadcrumbGraph, guideListGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Saudi Company Setup Guides for Foreigners | Dar El Wasl",
  description:
    "Plain-English guides to setting up a company in Saudi Arabia: MISA registration, foreign ownership, CR, legal forms, attestation and the portals.",
  path: "/guides",
  absoluteTitle: true,
});

export default async function GuidesPage() {
  const [guides, business] = await Promise.all([getGuides(), getBusiness()]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
  ];
  return (
    <>
      <JsonLd graph={[guideListGraph(guides), breadcrumbGraph(trail)]} />
      <PageHero
        trail={trail}
        title="Guides to setting up a company in Saudi Arabia"
        lede="How each part of a Saudi setup works today, written for founders and companies coming from abroad. Each guide lists the official sources it was checked against."
      />
      <section className="section section--tint">
        <div className="wrap">
          <ol className="guide-list guide-list--index">
            {guides.map((g) => (
              <li key={g.slug}>
                <h2 className="guide-list__h">
                  <Link href={`/guides/${g.slug}`} className="guide-list__title">
                    {g.title}
                  </Link>
                </h2>
                <div className="guide-list__body">
                  <p>{g.seo.description}</p>
                  <p className="guide-list__meta">
                    Reviewed <time dateTime={g.reviewed}>{formatDate(g.reviewed)}</time>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand business={business} />
    </>
  );
}
