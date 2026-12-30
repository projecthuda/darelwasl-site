import Link from "next/link";
import { ContactList } from "@/components/Company";
import { ChatIcon, PhoneIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Breadcrumbs, Checklist } from "@/components/Sections";
import { getBusiness, getIntake, getOffice } from "@/lib/content";
import { photos } from "@/lib/photos";
import { breadcrumbGraph, pageMetadata } from "@/lib/seo";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contact Wasl Arabia | Business Setup in Jeddah",
  absoluteTitle: true,
  description:
    "Message Wasl Arabia on WhatsApp at +966 57 937 3003 or email admin@darelwasl.com. Our office is in Jeddah, Saudi Arabia.",
  path: "/contact",
});

export default async function ContactPage() {
  const [business, intake, office] = await Promise.all([getBusiness(), getIntake(), getOffice()]);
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
            name: "Contact Wasl Arabia",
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
              <h1 id="contact-h">Message us or call</h1>
              <p className="lede">Tell us what you want to open. We reply in English, Arabic or Urdu.</p>
            </div>
            <div className="reach">
              <a className="btn btn--wa btn--xl" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
                <ChatIcon />
                WhatsApp
              </a>
              <a className="btn btn--light btn--xl" href={`tel:${business.phoneE164}`}>
                <PhoneIcon />
                Call
              </a>
              <p>
                Or write an email to <a href={`mailto:${business.email}`}>{business.email}</a>
              </p>
            </div>
          </div>
          <figure className="phero__fig">
            <Photo
              name="jeddah-lagoon"
              sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw"
              focus="50% 60%"
              priority
              className="phero__img"
            />
            <figcaption>
              {photos["jeddah-lagoon"].place}.{" "}
              <Link href="/credits#photo-credits">
                Photo: {photos["jeddah-lagoon"].credit.author}, {photos["jeddah-lagoon"].credit.licence}
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="consultation">
        <div className="wrap twocol">
          <div className="stack">
            <h2>What to tell us</h2>
            <p className="muted">Write what you know. We ask for the rest.</p>
            <Checklist items={intake} label="What to tell us" todo />
          </div>
          <div className="stack">
            <h2>Our details</h2>
            <ContactList business={business} office={office} />
          </div>
        </div>
      </section>
    </>
  );
}
