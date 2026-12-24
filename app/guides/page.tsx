import Link from "next/link";
import { formatDate } from "@/components/Guide";
import { ArrowIcon, DownloadIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/Sections";
import { getGuideGroups, getGuides } from "@/lib/content";
import { asset } from "@/lib/deploy";
import { guidePdf } from "@/lib/downloads";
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
        wideOnly
      >
        <a className="btn btn--light btn--lg" href={asset(guidePdf.file)} download>
          <DownloadIcon />
          Download the PDF ({guidePdf.size.replace(" ", "\u00a0")})
        </a>
      </PageHero>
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
      <section className="section section--sky" aria-labelledby="pdf-h">
        <div className="wrap split">
          <div className="split__head">
            <h2 id="pdf-h">The setup guides in one PDF</h2>
            <p className="lede">
              {guidePdf.pages} pages: the setup stage by stage, ownership, legal form, documents, registrations and a
              checklist to print. Free, with no form to fill in.
            </p>
          </div>
          <Photo
            name="guide-setup"
            sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw"
            className="split__img"
            focus="60% 50%"
          />
          <div className="split__body">
            <a className="btn btn--blue btn--lg" href={asset(guidePdf.file)} download>
              <DownloadIcon />
              Download the PDF ({guidePdf.size.replace(" ", "\u00a0")})
            </a>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
