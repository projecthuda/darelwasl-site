import { FirstMessage } from "@/components/FirstMessage";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Poster } from "@/components/Poster";
import { getBusiness, getIntake, getRoutes, getStations } from "@/lib/content";
import { breadcrumbGraph, pageMetadata } from "@/lib/seo";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contact Dar El Wasl | Business Setup in Saudi Arabia",
  absoluteTitle: true,
  description:
    "Message Dar El Wasl on WhatsApp at +966 57 937 3003 or email admin@darelwasl.com. Based in Riyadh, working across Saudi Arabia.",
  path: "/contact",
});

export default async function ContactPage() {
  const [business, intake, routes, stations] = await Promise.all([
    getBusiness(),
    getIntake(),
    getRoutes(),
    getStations(),
  ]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "ContactPage",
            "@id": `${business.url}/contact#page`,
            url: `${business.url}/contact`,
            name: "Contact Dar El Wasl",
            about: { "@id": `${business.url}/#organization` },
          },
          breadcrumbGraph(trail),
        ]}
      />
      <PageHero
        trail={trail}
        title="Start with a message"
        lede="WhatsApp is the easiest way to reach us. Fill in the blanks below, or write in your own words, and the adviser who reads it replies with the route that fits and what we need from you."
      />
      <section className="first first--compact" aria-label="Write your first message">
        <FirstMessage routes={routes} stations={stations} size="compact" />
      </section>

      <section className="section" id="consultation">
        <div className="wrap twocol">
          <div className="stack-lg">
            <div className="stack">
              <h2>Writing in your own words?</h2>
              <p className="muted">
                <a href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
                  Open WhatsApp with these prompts
                </a>{" "}
                and fill in what you can.
              </p>
              <ul className="ticks mt-16">
                {intake.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="stack">
            <h2>Other ways to reach us</h2>
            <dl className="contact-list">
              <div>
                <dt>WhatsApp and phone</dt>
                <dd>
                  <a href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>
                  {business.city}, {business.countryName}. We work across the Kingdom.
                </dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{business.languages.map((l) => l.name).join(", ")}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="wrap mt-64">
          <Poster name="kafd-night" focus="60% 45%" />
        </div>
      </section>
    </>
  );
}
