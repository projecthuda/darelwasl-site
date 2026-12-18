import Link from "next/link";
import { notFound } from "next/navigation";
import { ChatIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CtaBand, FaqList, RouteSteps } from "@/components/Sections";
import { getBusiness, getFaqs, getGuides, getRoute, getRoutes, getStations } from "@/lib/content";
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
    ["Can a foreigner own 100%", "Can you help if I'm outside", "Do you publish prices", "What is activation"].some(
      (q) => f.q.startsWith(q),
    ),
  );

  return (
    <>
      <JsonLd graph={[routeServiceGraph(route), breadcrumbGraph(trail)]} />
      <PageHero trail={trail} title={route.title} lede={route.summary}>
        <a className="btn btn--wa btn--lg" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
          <ChatIcon />
          Send this route on WhatsApp
        </a>
        <Link className="btn btn--ghost btn--lg" href="/saudi">
          Compare all routes
        </Link>
      </PageHero>

      <section className="section">
        <div className="wrap route-layout">
          <div className="stack-lg">
            <div>
              <h2>Your route, step by step</h2>
              <RouteSteps route={route} stations={stations} />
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
            <a className="btn btn--wa" href={whatsappLink(routeMessage(route))} target="_blank" rel="noopener">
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
              <ul className="link-list">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/saudi/${o.slug}`}>{o.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            {routeGuides.length > 0 && (
              <div className="mt-32">
                <h3 className="subhead">Guides for this route</h3>
                <ul className="link-list">
                  {routeGuides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/guides/${g.slug}`}>{g.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <FaqList items={routeFaqs} />
        </div>
      </section>

      <CtaBand business={business} route={route} />
    </>
  );
}
