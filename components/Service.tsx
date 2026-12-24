import Link from "next/link";
import type { ServicePage } from "@/content/types";
import { getGuides, getServices } from "@/lib/content";
import { SERVICE_IMAGE } from "@/lib/photos";
import { breadcrumbGraph, faqGraph, serviceGraph } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, ChatIcon } from "./Icons";
import { JsonLd } from "./JsonLd";
import { PageHero } from "./PageHero";
import { partSections, PartSources, toned, tones } from "./Parts";
import { CtaBand, FaqList } from "./Sections";

/** One service in full: what it covers, how it runs, the rules behind it, questions and sources. */
export async function ServicePageView({ service: s }: { service: ServicePage }) {
  const [guides, services] = await Promise.all([getGuides(), getServices()]);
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
        <div className="wrap twocol">
          <div className="stack">
            <h2>Read next</h2>
            <ul className="link-list">
              {s.guides
                .flatMap((slug) => guides.filter((g) => g.slug === slug))
                .map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`}>
                      {g.title}
                      <ArrowIcon />
                    </Link>
                  </li>
                ))}
              {services
                .filter((x) => x.slug !== s.slug)
                .map((x) => (
                  <li key={x.slug}>
                    <Link href={`/saudi/${x.slug}`}>
                      {x.name}
                      <ArrowIcon />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <PartSources reviewed={s.reviewed} sources={s.sources} />
        </div>
      </section>

      <CtaBand heading={s.cta.heading} body={s.cta.body} />
    </>
  );
}
