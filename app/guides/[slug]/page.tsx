import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, GuideArticle } from "@/components/Guide";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand, FaqList } from "@/components/Sections";
import { getBusiness, getGuide, getGuides } from "@/lib/content";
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
        meta={
          <>
            Reviewed <time dateTime={guide.reviewed}>{formatDate(guide.reviewed)}</time> by {business.name}, against the
            official sources listed at the end.
          </>
        }
      />

      <section className="section guide-section">
        <GuideArticle guide={guide} faq={<FaqList items={guide.faqs} />} />
      </section>

      {related.length > 0 && (
        <section className="section section--tint" aria-labelledby="related-h">
          <div className="wrap">
            <h2 id="related-h" className="related__h">
              Related guides
            </h2>
            <ul className="guide-list guide-list--compact">
              {related.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="guide-list__title">
                    {g.title}
                  </Link>
                  <p>{g.seo.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand business={business} heading="Tell us your activity. We check it against these rules." />
    </>
  );
}
