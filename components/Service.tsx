import Link from "next/link";
import type { ServicePage } from "@/content/types";
import { getGuides } from "@/lib/content";
import { SERVICE_IMAGE } from "@/lib/photos";
import { breadcrumbGraph, faqGraph, serviceGraph } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";
import { JsonLd } from "./JsonLd";
import { PageHero } from "./PageHero";
import { guideLine, LinkLines } from "./Guide";
import { partSections, toned, tones } from "./Parts";
import { CtaBand, FaqList } from "./Sections";
import { SourceList } from "./Sources";

/** One service in full: what it covers, how it runs, the rules behind it, questions and sources. */
export async function ServicePageView({ service: s }: { service: ServicePage }) {
  const guides = await getGuides();
  const path = `/saudi/${s.slug}`;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/saudi/whats-included" },
    { name: s.name, path },
  ];
  const [image, focus] = SERVICE_IMAGE[s.slug];
  const tone = tones(toned(s.parts) + 2);
  return (
    <>
      <JsonLd
        graph={[
          serviceGraph({ name: s.title, description: s.seo.description, path, serviceType: s.kind }),
          faqGraph(s.faqs, path),
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero trail={trail} title={s.title} lede={s.lede} image={image} focus={focus}>
        <a className="btn btn--wa btn--lg" href={whatsappLink(s.ask)} target="_blank" rel="noopener">
          <ChatIcon />
          Ask on WhatsApp
        </a>
        <Link className="btn btn--ghost btn--lg" href="/cost-estimate">
          Get a cost estimate
        </Link>
      </PageHero>

      {partSections(s.parts, tone)}

      <section className={`section${tone()}`}>
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Common questions</h2>
            <p className="muted">
              More in the <Link href="/resources/faqs">full FAQ</Link>.
            </p>
          </div>
          <FaqList items={s.faqs} />
        </div>
      </section>

      <section className={`section${tone()}`}>
        <div className="wrap stack">
          <h2>Read next</h2>
          <LinkLines items={s.guides.flatMap((slug) => guides.filter((g) => g.slug === slug)).map(guideLine)} />
          <SourceList reviewed={s.reviewed} sources={s.sources} />
        </div>
      </section>

      <CtaBand heading={s.cta.heading} body={s.cta.body} />
    </>
  );
}
