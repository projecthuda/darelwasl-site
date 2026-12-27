import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideArticle, guideLine, LinkLines } from "@/components/Guide";
import { ArrowIcon, DownloadIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand, FaqList } from "@/components/Sections";
import { getBusiness, getGuide, getGuides } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { asset } from "@/lib/deploy";
import { guidePdf } from "@/lib/downloads";
import { articleGraph, breadcrumbGraph, faqGraph, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

/** The tool that answers a guide's question for the reader's own case. */
const TOOL: Record<string, { href: string; label: string }> = {
  "company-renewal-calendar-saudi-arabia": { href: "/renewal-dates", label: "Work out your own dates" },
  "iqama-renewal-employers-saudi-arabia": { href: "/renewal-dates", label: "Put your dates in a calendar" },
  "document-attestation-saudi-arabia": { href: "/setup-plan#owner=company", label: "See which papers you need" },
  "start-business-saudi-arabia-from-india": {
    href: "/setup-plan#owner=company&from=in",
    label: "See your steps and papers",
  },
  "start-business-saudi-arabia-from-pakistan": {
    href: "/setup-plan#owner=company&from=pk",
    label: "See your steps and papers",
  },
  "start-business-saudi-arabia-from-uae": {
    href: "/setup-plan#owner=company&from=ae",
    label: "See your steps and papers",
  },
};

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

  const tool = TOOL[guide.slug];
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
        remember={guide.remember}
        compact
        meta={
          <>
            Checked by {business.name} on <time dateTime={guide.reviewed}>{formatDate(guide.reviewed)}</time>. The
            sources are at the end.
          </>
        }
      >
        {guide.slug === "company-setup-saudi-arabia" && (
          <a className="btn btn--light btn--lg" href={asset(guidePdf.file)} download>
            <DownloadIcon />
            Download the booklet ({guidePdf.size.replace(" ", "\u00a0")})
          </a>
        )}
        {tool && (
          <Link className="btn btn--light btn--lg" href={tool.href}>
            {tool.label}
            <ArrowIcon />
          </Link>
        )}
      </PageHero>

      <section className="section guide-section">
        <GuideArticle guide={guide} faq={<FaqList items={guide.faqs} />} />
      </section>

      {related.length > 0 && (
        <section className="section section--sky" aria-labelledby="related-h">
          <div className="wrap stack">
            <h2 id="related-h">Read next</h2>
            <LinkLines items={related.map(guideLine)} />
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
