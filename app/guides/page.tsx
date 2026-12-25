import { guideLine, LinkLines } from "@/components/Guide";
import { DownloadIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/Sections";
import { getGuideGroups, getGuides } from "@/lib/content";
import { asset } from "@/lib/deploy";
import { guidePdf } from "@/lib/downloads";
import { breadcrumbGraph, guideListGraph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Saudi Company Setup Guides for Foreigners | Wasl Arabia",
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
        lede="Each page answers one question and says where the rule comes from. If you are new to this, start with the five steps or the booklet."
      >
        <a className="btn btn--light btn--lg" href={asset(guidePdf.file)} download>
          <DownloadIcon />
          Download the booklet ({guidePdf.size.replace(" ", "\u00a0")})
        </a>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <nav className="jump" aria-label="Topics">
            {groups.map((group) => (
              <a key={group.id} href={`#${group.id}`}>
                {group.title}
              </a>
            ))}
          </nav>
          {groups.map((group) => (
            <section key={group.id} id={group.id} className="guide-group" aria-labelledby={`${group.id}-h`}>
              <h2 id={`${group.id}-h`}>{group.title}</h2>
              <LinkLines items={group.guides.map(guideLine)} />
            </section>
          ))}
        </div>
      </section>
      <section className="section section--sky" aria-labelledby="pdf-h">
        <div className="wrap split">
          <div className="split__head">
            <h2 id="pdf-h">The short version, to keep</h2>
            <p className="lede">
              Opening a company in Jeddah: {guidePdf.pages} pages made for a phone screen. They follow one company from
              the first decision to the end of its first year. Free, with no form to fill in.
            </p>
          </div>
          <Photo
            name="booklet"
            sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw"
            className="split__img split__img--whole"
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
