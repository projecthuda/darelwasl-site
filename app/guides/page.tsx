import Link from "next/link";
import { formatDate } from "@/components/Guide";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/Sections";
import { getGuideGroups, getGuides } from "@/lib/content";
import { guidePicture } from "@/lib/photos";
import { breadcrumbGraph, guideListGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Saudi Company Setup Guides for Foreigners | Dar El Wasl",
  description:
    "Plain-English guides to company setup in Saudi Arabia: MISA, foreign ownership, CR, investor visa, Premium Residency, trademarks, India and Pakistan.",
  path: "/guides",
  absoluteTitle: true,
});

export default async function GuidesPage() {
  const [guides, groups] = await Promise.all([getGuides(), getGuideGroups()]);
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
        image="books"
        focus="0% 50%"
      />
      <section className="section">
        <div className="wrap">
          {groups.map((group) => (
            <section key={group.title} className="guide-group">
              <h2>{group.title}</h2>
              <ol className="guide-list">
                {group.guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="guide-row">
                      <Photo
                        name={guidePicture(g.slug).name}
                        focus={guidePicture(g.slug).focus}
                        sizes="(min-width: 820px) 200px, 100vw"
                        decorative
                      />
                      <h3>{g.title}</h3>
                      <div>
                        <p>{g.seo.description}</p>
                        <p className="guide-row__meta">
                          <span>
                            Reviewed <time dateTime={g.reviewed}>{formatDate(g.reviewed)}</time>
                          </span>
                          <ArrowIcon />
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
