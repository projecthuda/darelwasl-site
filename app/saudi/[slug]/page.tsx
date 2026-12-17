import Link from "next/link";
import { notFound } from "next/navigation";
import { ChatIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RouteMap } from "@/components/RouteMap";
import { CtaBand, FaqList, RouteStrip } from "@/components/Sections";
import { getBusiness, getFaqs, getRoute, getRoutes, getStations } from "@/lib/content";
import { breadcrumbGraph, pageMetadata, routeServiceGraph } from "@/lib/seo";
import { routeMessage, whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;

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
  const [route, routes, stations, business, faqs] = await Promise.all([
    getRoute(slug),
    getRoutes(),
    getStations(),
    getBusiness(),
    getFaqs(),
  ]);
  if (!route) notFound();

  const trail = [
    { name: "Home", path: "/" },
    { name: "Setup routes", path: "/saudi" },
    { name: route.line, path: `/saudi/${route.slug}` },
  ];
  const others = routes.filter((r) => r.slug !== route.slug);
  const routeFaqs = faqs.filter((f) =>
    ["Can a foreigner own 100%", "Can you help if I'm outside", "Do you publish prices", "What is activation"].some(
      (q) => f.q.startsWith(q),
    ),
  );

  return (
    <>
      <JsonLd graph={[routeServiceGraph(route), breadcrumbGraph(trail)]} />
      <PageHero
        photo={route.slug === "entrepreneur" ? "kafd-metro" : "kafd-night"}
        focus={route.slug === "gcc" ? "30% 40%" : undefined}
        trail={trail}
        title={route.title}
        lede={route.summary}
      >
        <a className="btn btn--primary btn--lg" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
          <ChatIcon />
          Send this route on WhatsApp
        </a>
        <Link className="btn btn--ghost btn--lg" href="/saudi">
          Compare all routes
        </Link>
      </PageHero>

      <section className="section section--map" aria-label={`${route.line} route map`}>
        <div className="wrap">
          <RouteMap routes={routes} stations={stations} initial={route.slug} mode="route" />
        </div>
      </section>

      <section className="section">
        <div className="wrap route-layout" data-line={route.color}>
          <div className="stack-lg">
            <div>
              <h2>Your route, stop by stop</h2>
              <RouteStrip route={route} stations={stations} />
            </div>
            <div>
              <h2>Who this route is for</h2>
              <ul className="bullets mt-16">
                {route.forWho.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="note-box">
              <h3 className="subhead">Important notes</h3>
              <ul className="stack">
                {route.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
                <li>General information, not legal advice.</li>
              </ul>
            </div>
          </div>
          <aside aria-label="What to prepare">
            <div>
              <h2 className="subhead">What we need from you</h2>
              <ul className="bullets">
                {route.needFromYou.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="subhead">What you get</h2>
              <ul className="bullets">
                {route.youGet.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <a className="btn btn--primary" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
              <ChatIcon />
              Send this route on WhatsApp
            </a>
          </aside>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap faq-grid">
          <div className="stack">
            <h2>Common questions on this route</h2>
            <p className="muted">
              More in the <Link href="/resources/faqs">full FAQ</Link>.
            </p>
            <div className="mt-32">
              <h3 className="subhead">Other routes</h3>
              <div className="other-lines">
                {others.map((o) => (
                  <Link key={o.slug} href={`/saudi/${o.slug}`} data-line={o.color}>
                    <span className="roundel" data-line={o.color} aria-hidden="true" />
                    {o.line}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <FaqList items={routeFaqs} />
        </div>
      </section>

      <CtaBand business={business} route={route} />
    </>
  );
}
