import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, GuideArticle } from "@/components/Guide";
import { DownloadIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand, FaqList } from "@/components/Sections";
import { getBusiness, getGuide, getGuides } from "@/lib/content";
import { guidePicture } from "@/lib/photos";
import { asset } from "@/lib/deploy";
import { guidePdf } from "@/lib/downloads";
import { articleGraph, breadcrumbGraph, faqGraph, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.seo.title,
    description: guide.seo.description,
    path: `/guides/${guide.slug}`,
    absoluteTitle: true,
    type: "article",
    published: guide.published,
    modified: guide.reviewed,
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [guide, guides, business] = await Promise.all([getGuide(slug), getGuides(), getBusiness()]);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.short, path },
  ];
  const related = guide.related
    .map((s) => guides.find((g) => g.slug === s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <>
      <JsonLd
        graph={[
          articleGraph(guide),
          breadcrumbGraph(trail),
          ...(guide.faqs.length ? [faqGraph(guide.faqs, path)] : []),
        ]}
      />
      <PageHero
        trail={trail}
        title={guide.title}
        lede={guide.answer}
        image={guidePicture(guide.slug).name}
        focus={guidePicture(guide.slug).focus}
        compact
        meta={
          <>
            Reviewed <time dateTime={guide.reviewed}>{formatDate(guide.reviewed)}</time> by {business.name}, against the
            official sources listed at the end.
          </>
        }
      >
        {guide.slug === "company-setup-saudi-arabia" && (
          <a className="btn btn--light btn--lg" href={asset(guidePdf.file)} download>
            <DownloadIcon />
            Download the booklet ({guidePdf.size.replace(" ", "\u00a0")})
          </a>
        )}
      </PageHero>

      <section className="section guide-section">
        <GuideArticle guide={guide} faq={<FaqList items={guide.faqs} />} />
      </section>

      {related.length > 0 && (
        <section className="section section--sky" aria-labelledby="related-h">
          <div className="wrap">
            <h2 id="related-h">Related guides</h2>
            <ul className="related">
              {related.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`}>
                    <Photo
                      name={guidePicture(g.slug).name}
                      focus={guidePicture(g.slug).focus}
                      sizes="(min-width: 1000px) 420px, 100vw"
                      decorative
                    />
                    <h3>{g.title}</h3>
                    <p>{g.seo.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand heading="Tell us your activity. We check it against these rules." />
    </>
  );
}
