import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, ChatIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Checklist, CtaBand, FaqList, RouteSteps } from "@/components/Sections";
import { getBusiness, getFaqs, getGuides, getRoute, getRoutes, getStations } from "@/lib/content";
import { asset } from "@/lib/deploy";
import { routeName } from "@/lib/names";
import type { PictureName } from "@/lib/photos";
import { breadcrumbGraph, pageMetadata, routeServiceGraph } from "@/lib/seo";
import { routeMessage, whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

/** Riyadh, one photograph per route. */
const ROUTE_IMAGE: Record<string, [PictureName, string]> = {
  "foreign-investors": ["kafd-night", "62% 40%"],
  entrepreneur: ["kafd-metro", "40% 50%"],
  gcc: ["kingdom-sunset", "62% 50%"],
};

export async function generateStaticParams() {
  const routes = await getRoutes();
  return routes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = await getRoute(slug);
  if (!route) return {};
  return pageMetadata({ title: route.seo.title, description: route.seo.description, path: `/saudi/${route.slug}` });
}

export default async function RoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [route, routes, stations, business, faqs, guides] = await Promise.all([
    getRoute(slug),
    getRoutes(),
    getStations(),
    getBusiness(),
    getFaqs(),
    getGuides(),
  ]);
  if (!route) notFound();
  const routeGuides = route.guides.flatMap((g) => guides.filter((x) => x.slug === g));

  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: route.line, path: `/saudi/${route.slug}` },
  ];
  const others = routes.filter((r) => r.slug !== route.slug);
  const routeFaqs = faqs.filter((f) =>
    ["Can a foreigner own 100%", "Can you help if I’m outside", "Do you publish prices", "What is activation"].some(
      (q) => f.q.startsWith(q),
    ),
  );

  return (
    <>
      <JsonLd graph={[routeServiceGraph(route), breadcrumbGraph(trail)]} />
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

      <section className="section">
        <div className="wrap split">
          <h2 className="split__head">What you get</h2>
          <Photo
            name="hero-s"
            sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw"
            className="split__img split__img--square"
          />
          <div className="split__body">
            <Checklist items={route.youGet} label="What you get" />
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

      {routeGuides.length > 0 && (
        <section className="section section--sky" aria-labelledby="route-guides-h">
          <div className="wrap twocol">
            <h2 id="route-guides-h">Guides for this route</h2>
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
        </section>
      )}

      <section className="section">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Common questions on this route</h2>
            <p className="muted">
              More in the <Link href="/resources/faqs">full FAQ</Link>. Not your route? See{" "}
              <Link href={`/saudi/${others[0].slug}`}>{routeName(others[0])} setup</Link> or{" "}
              <Link href={`/saudi/${others[1].slug}`}>{routeName(others[1])} setup</Link>.
            </p>
          </div>
          <FaqList items={routeFaqs} />
        </div>
      </section>

      <CtaBand route={route} />
    </>
  );
}
