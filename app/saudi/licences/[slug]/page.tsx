import Link from "next/link";
import { notFound } from "next/navigation";
import { guideLine, Inline, LinkLines } from "@/components/Guide";
import { SourceList } from "@/components/Sources";
import { ArrowIcon, ChatIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Logo } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { CtaBand, FaqList } from "@/components/Sections";
import { getActivities, getActivity, getGuides } from "@/lib/content";
import { independenceLine } from "@/lib/logos";
import { breadcrumbGraph, faqGraph, pageMetadata, serviceGraph } from "@/lib/seo";
import { textOf } from "@/lib/plan";
import { activityMessage, whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getActivities()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const a = await getActivity((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.seo.title, description: a.seo.description, path: `/saudi/licences/${a.slug}` });
}

export default async function ActivityPage({ params }: Props) {
  const { slug } = await params;
  const [a, all, guides] = await Promise.all([getActivity(slug), getActivities(), getGuides()]);
  if (!a) notFound();
  const path = `/saudi/licences/${a.slug}`;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Licences and industries", path: "/saudi/licences" },
    { name: a.name, path },
  ];
  const withLogos = a.approvals.some((x) => x.logo);

  return (
    <>
      <JsonLd
        graph={[
          serviceGraph({ name: a.title, description: a.seo.description, path, serviceType: "Business setup" }),
          faqGraph(a.faqs, path),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero trail={trail} title={a.title} lede={a.answer} facts={a.glance}>
        <a className="btn btn--wa btn--lg" href={whatsappLink(activityMessage(a))} target="_blank" rel="noopener">
          <ChatIcon />
          Ask about {a.kind === "licence" ? "this licence" : "this industry"}
        </a>
        <Link className="btn btn--ghost btn--lg" href="/cost-estimate">
          Get a cost estimate
        </Link>
      </PageHero>

      <section className="section section--sky">
        <div className="wrap twocol">
          <div className="stack">
            <h2>Can a foreigner own it?</h2>
            {a.ownership.map((p) => (
              <p key={p}>
                <Inline text={p} />
              </p>
            ))}
          </div>
          <div className="stack">
            <h2>What it covers</h2>
            <ul className="bullets">
              {a.covers.map((x) => (
                <li key={x}>
                  <Inline text={x} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Who has to approve it</h2>
          </div>
          <ol className="approvals">
            {a.approvals.map((x) => (
              <li key={x.who + x.what}>
                <h3>{x.who}</h3>
                <p>
                  <Inline text={x.what} />
                </p>
                <span className="approvals__logo">{x.logo && <Logo id={x.logo} />}</span>
              </li>
            ))}
          </ol>
          {withLogos && <p className="small-note">{independenceLine}</p>}
        </div>
      </section>

      <section className="section section--stone">
        <div className="wrap twocol">
          <div className="stack">
            <h2>What to have ready</h2>
            <ul className="bullets bullets--open">
              {a.prepare.map(textOf).map((x) => (
                <li key={x}>
                  <Inline text={x} />
                </li>
              ))}
            </ul>
          </div>
          <div className="stack">
            <h2>What usually holds it up</h2>
            <ul className="bullets">
              {a.delays.map((x) => (
                <li key={x}>
                  <Inline text={x} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Common questions</h2>
            <p className="muted">
              See <Link href="/saudi/whats-included">what our service includes</Link>.
            </p>
          </div>
          <FaqList items={a.faqs} />
        </div>
      </section>

      <section className="section section--sky">
        <div className="wrap stack">
          <h2>Read next</h2>
          <LinkLines
            items={[
              ...a.guides.flatMap((s) => guides.filter((g) => g.slug === s)).map(guideLine),
              ...a.related
                .flatMap((s) => all.filter((x) => x.slug === s))
                .map((x) => ({ href: `/saudi/licences/${x.slug}`, name: x.name, line: x.line })),
            ]}
          />
          <SourceList reviewed={a.reviewed} sources={a.sources} />
        </div>
      </section>

      <CtaBand
        heading={`Planning ${a.what}? Send us the outline.`}
        body="Tell us what the company will do and who will own it. We reply with the approvals it needs and a checklist of what to send us."
      />
    </>
  );
}
