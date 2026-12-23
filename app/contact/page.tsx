import Link from "next/link";
import { FirstMessage } from "@/components/FirstMessage";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Breadcrumbs, Checklist } from "@/components/Sections";
import { getBusiness, getIntake } from "@/lib/content";
import { photos } from "@/lib/photos";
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
      <section className="hero hero--contact" aria-labelledby="contact-h">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <Breadcrumbs trail={trail} />
            <div>
              <h1 id="contact-h">Start with a message</h1>
              <p className="lede">
                WhatsApp is the easiest way to reach us. Fill in the blanks below, or write in your own words, and the
                adviser who reads it replies with the route that fits and what we need from you.
              </p>
            </div>
            <FirstMessage />
          </div>
          <Photo name="hero-s" sizes="(min-width: 1000px) 50vw, 92vw" priority className="hero__art" />
        </div>
      </section>

      <section className="section" id="consultation">
        <div className="wrap twocol">
          <div className="stack">
            <h2>Writing in your own words?</h2>
            <p className="muted">
              <a href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
                Open WhatsApp with these prompts
              </a>{" "}
              and fill in what you can.
            </p>
            <Checklist items={intake} label="What to include" todo />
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
        <div className="wrap">
          <figure className="shot">
            <Photo name="kafd-night" sizes="(min-width: 1376px) 1280px, 92vw" focus="60% 45%" />
            <figcaption>
              {photos["kafd-night"].place}.{" "}
              <Link href="/about#photo-credits">
                Photo: {photos["kafd-night"].credit.author}, {photos["kafd-night"].credit.licence}
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
