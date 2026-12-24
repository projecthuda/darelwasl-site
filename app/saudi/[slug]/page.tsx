import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, ChatIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ROUTE_IMAGE } from "@/components/RouteCards";
import { partSections, PartSources, toned, tones } from "@/components/Parts";
import { Checklist, CtaBand, FaqList, RouteSteps } from "@/components/Sections";
import { ServicePageView } from "@/components/Service";
import { getBusiness, getGuides, getRoute, getRoutes, getService, getServices, getStations } from "@/lib/content";
import type { SetupRoute } from "@/content/types";
import { asset } from "@/lib/deploy";
import { routeName } from "@/lib/names";
import { breadcrumbGraph, faqGraph, pageMetadata, routeServiceGraph } from "@/lib/seo";
import { routeMessage, whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

export async function generateStaticParams() {
  const [routes, services] = await Promise.all([getRoutes(), getServices()]);
  return [...routes, ...services].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = (await getRoute(slug)) ?? (await getService(slug));
  if (!page) return {};
  return pageMetadata({ title: page.seo.title, description: page.seo.description, path: `/saudi/${slug}` });
}

/** A setup route, or one of the services around it. Both live directly under /saudi. */
export default async function SaudiPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (service) return <ServicePageView service={service} />;
  const route = await getRoute(slug);
  if (!route) notFound();
  return <RouteView route={route} />;
}

async function RouteView({ route }: { route: SetupRoute }) {
  const [routes, stations, business, guides] = await Promise.all([
    getRoutes(),
    getStations(),
    getBusiness(),
    getGuides(),
  ]);
  const path = `/saudi/${route.slug}`;
  const routeGuides = route.guides.flatMap((g) => guides.filter((x) => x.slug === g));

  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: route.line, path },
  ];
  const others = routes.filter((r) => r.slug !== route.slug);
  // White after the route sheet, then the parts, the reading list and the questions.
  const tone = tones(toned(route.parts) + 3);

  return (
    <>
      <JsonLd graph={[routeServiceGraph(route), faqGraph(route.faqs, path), breadcrumbGraph(trail)]} />
      <PageHero
        trail={trail}
        title={route.title}
        lede={route.summary}
        image={ROUTE_IMAGE[route.slug][0]}
        focus={ROUTE_IMAGE[route.slug][1]}
      >
        <a className="btn btn--wa btn--lg" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
          <ChatIcon />
          Send this route on WhatsApp
        </a>
        <Link className="btn btn--ghost btn--lg" href="/saudi">
          Compare all routes
        </Link>
      </PageHero>

      <section className="section section--sky">
        <div className="wrap route-layout">
          <div className="route-sheet">
            <div className="sheet__head">
              <img src={asset("/mark.svg")} alt="" width={30} height={27} />
              <span>{business.name}</span>
            </div>
            <h2>Your route, step by step</h2>
            <RouteSteps route={route} stations={stations} />
          </div>
          <aside className="route-aside" aria-label="What to prepare">
            <div>
              <h2>Who this route is for</h2>
              <ul className="bullets">
                {route.forWho.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>What we need from you</h2>
              <ul className="bullets bullets--open">
                {route.needFromYou.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <a className="btn btn--wa" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
              <ChatIcon />
              Send this route on WhatsApp
            </a>
          </aside>
        </div>
      </section>

      <section className={`section${tone()}`}>
        <div className="wrap twocol">
          <div className="stack">
            <h2>What you get</h2>
            <Checklist items={route.youGet} label="What you get" />
          </div>
          <div>
            <div className="note-box">
              <h3 className="subhead">Important notes</h3>
              <ul>
                {route.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
                <li>General information, not legal advice.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {partSections(route.parts, tone)}

      <section className={`section${tone()}`}>
        <div className="wrap twocol">
          <div className="stack">
            <h2>Guides for this route</h2>
            <ul className="link-list">
              {routeGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`}>
                    {g.title}
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <PartSources reviewed={route.reviewed} sources={route.sources} />
        </div>
      </section>

      <section className={`section${tone()}`}>
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Common questions on this route</h2>
            <p className="muted">
              More in the <Link href="/resources/faqs">full FAQ</Link>. Not your route? See{" "}
              <Link href={`/saudi/${others[0].slug}`}>{routeName(others[0])} setup</Link> or{" "}
              <Link href={`/saudi/${others[1].slug}`}>{routeName(others[1])} setup</Link>.
            </p>
          </div>
          <FaqList items={route.faqs} />
        </div>
      </section>

      <CtaBand route={route} />
    </>
  );
}
