import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, Inline } from "@/components/Guide";
import { ArrowIcon, ChatIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Logo } from "@/components/Logo";
import { PageHero } from "@/components/PageHero";
import { CtaBand, FaqList } from "@/components/Sections";
import { getActivities, getActivity, getGuides } from "@/lib/content";
import { independenceLine } from "@/lib/logos";
import type { PictureName } from "@/lib/photos";
import { breadcrumbGraph, faqGraph, pageMetadata, serviceGraph } from "@/lib/seo";
import { activityMessage, whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

/** Riyadh, shared out so neighbouring pages open differently. */
const IMAGE: Record<string, [PictureName, string]> = {
  trading: ["riyadh-dusk", "72% 50%"],
  services: ["kafd-plaza", "34% 50%"],
  industrial: ["kafd-facade", "40% 40%"],
  professional: ["kafd-night", "62% 40%"],
  contracting: ["kafd-facade", "60% 60%"],
  "real-estate": ["kingdom-sunset", "62% 50%"],
  transport: ["kafd-metro", "40% 50%"],
  technology: ["kafd-night", "40% 50%"],
  healthcare: ["kafd-plaza", "70% 50%"],
  hospitality: ["riyadh-dusk", "45% 50%"],
  education: ["kafd-metro", "60% 50%"],
  energy: ["kingdom-sunset", "40% 50%"],
};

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
  const [image, focus] = IMAGE[a.slug] ?? ["kafd-plaza", "34% 50%"];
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
      <PageHero trail={trail} title={a.title} lede={a.answer} image={image} focus={focus}>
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
              {a.prepare.map((x) => (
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
        <div className="wrap twocol">
          <div className="stack">
            <h2>Read next</h2>
            <ul className="link-list">
              {a.guides
                .flatMap((s) => guides.filter((g) => g.slug === s))
                .map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`}>
                      {g.title}
                      <ArrowIcon />
                    </Link>
                  </li>
                ))}
              {a.related
                .flatMap((s) => all.filter((x) => x.slug === s))
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={`/saudi/licences/${x.slug}`}>
                      {x.title}
                      <ArrowIcon />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div className="stack">
            <h2>Sources</h2>
            <p className="muted">
              Checked on <time dateTime={a.reviewed}>{formatDate(a.reviewed)}</time>. Rules change, so we confirm yours
              on the first call. General information, not legal advice.
            </p>
            <ul className="sources">
              {a.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener">
                    {s.title}
                  </a>
                  <span>{s.publisher}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        heading={`Planning ${a.what}? Send us the outline.`}
        body="Tell us what the company will do and who will own it. We reply with the approvals it needs and a checklist of what to send us."
      />
    </>
  );
}
