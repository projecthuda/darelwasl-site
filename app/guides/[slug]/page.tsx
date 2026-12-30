import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideArticle, guideLine, LinkLines } from "@/components/Guide";
import { ArrowIcon, ChatIcon, DownloadIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand, FaqList } from "@/components/Sections";
import { getBusiness, getGuide, getGuides } from "@/lib/content";
import { formatDate } from "@/lib/date";
import { asset } from "@/lib/deploy";
import { guidePdf } from "@/lib/downloads";
import { articleGraph, breadcrumbGraph, faqGraph, pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

/** Guides about renewals: the button opens WhatsApp with this message. */
const ASK: Record<string, string> = {
  "company-renewal-calendar-saudi-arabia":
    "Hello Wasl Arabia, what does my company have to renew, and when? Can you help me?",
  "iqama-renewal-employers-saudi-arabia": "Hello Wasl Arabia, I need help with renewing an iqama.",
};

/** The papers for the reader's own case, with the first answers already given. */
const PAPERS: Record<string, { href: string; label: string }> = {
  "document-attestation-saudi-arabia": { href: "/setup-plan#owner=company", label: "See which papers you need" },
  "start-business-saudi-arabia-from-india": {
    href: "/setup-plan#owner=company&from=in",
    label: "See your papers",
  },
  "start-business-saudi-arabia-from-pakistan": {
    href: "/setup-plan#owner=company&from=pk",
    label: "See your papers",
  },
  "start-business-saudi-arabia-from-uae": {
    href: "/setup-plan#owner=company&from=ae",
    label: "See your papers",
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

  const papers = PAPERS[guide.slug];
  const ask = ASK[guide.slug];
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
        {papers && (
          <Link className="btn btn--light btn--lg" href={papers.href}>
            {papers.label}
            <ArrowIcon />
          </Link>
        )}
        {ask && (
          <a className="btn btn--wa btn--lg" href={whatsappLink(ask)} target="_blank" rel="noopener">
            <ChatIcon />
            Ask us on WhatsApp
          </a>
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
