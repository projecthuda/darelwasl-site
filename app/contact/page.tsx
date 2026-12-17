import { ChatIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SetupPlanner } from "@/components/SetupPlanner";
import { getBusiness, getIntake } from "@/lib/content";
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
  const [business, intake] = await Promise.all([getBusiness(), getIntake()]);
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
        lede="WhatsApp is the fastest way to reach us. Send a few lines about your business and we reply with the route that fits and what we need from you."
      >
        <a className="btn btn--primary btn--lg" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
          <ChatIcon />
          Message us on WhatsApp
        </a>
      </PageHero>

      <section className="section" id="consultation">
        <div className="wrap twocol">
          <div className="stack-lg">
            <div className="stack">
              <h2>What to include</h2>
              <p className="muted">The message we open for you already has these as prompts.</p>
              <ul className="ticks mt-16">
                {intake.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="planner-wrap">
              <SetupPlanner />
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
      </section>
    </>
  );
}
