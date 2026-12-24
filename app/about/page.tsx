import { ClientStrip } from "@/components/Clients";
import { ContactList, Team } from "@/components/Company";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand, Testimonials } from "@/components/Sections";
import { getBusiness, getClients, getHowWeWork, getOffice, getTeam, getTestimonials } from "@/lib/content";
import { breadcrumbGraph, pageMetadata } from "@/lib/seo";
import { photos } from "@/lib/photos";

export const metadata = pageMetadata({
  title: "About Wasl Arabia | Business Setup in Jeddah",
  absoluteTitle: true,
  description:
    "Wasl Arabia is a business setup firm in Jeddah. We turn Saudi company setup into a written plan and a clear sequence, in English, Arabic or Urdu.",
  path: "/about",
});

const whatWeDo = [
  "Check whether your activity allows foreign ownership, and on what conditions",
  "Write the checklist of documents and approvals for your case",
  "File the registrations with MISA, the Ministry of Commerce, ZATCA and the other authorities",
  "Open and update the government portals your company has to use",
  "Keep renewals, visas and changes in order after you open",
];

const principles = [
  { title: "The right order", detail: "Each registration needs the one before it, so we plan them all first." },
  { title: "In writing", detail: "You get a list you can check, and a confirmation when each step is done." },
  {
    title: "Honest timelines",
    detail: "Timelines and deliverables are confirmed once we review your inputs and scope.",
  },
  {
    title: "Specialists when needed",
    detail: "We bring in a licensed specialist when your case needs a specialist opinion.",
  },
];

export default async function AboutPage() {
  const [steps, business, office, team, clients, testimonials] = await Promise.all([
    getHowWeWork(),
    getBusiness(),
    getOffice(),
    getTeam(),
    getClients(),
    getTestimonials(),
  ]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];
  return (
    <>
      <JsonLd graph={[breadcrumbGraph(trail)]} />
      <PageHero
        image="jeddah-makkah-night"
        focus="74% 50%"
        trail={trail}
        title="Business setup consultants in Jeddah"
        lede="Wasl Arabia turns a Saudi company setup into a written plan, files every step of it, and stays on for the renewals. We work in English, Arabic and Urdu."
      />

      <ClientStrip {...clients} />

      <section className="section section--sky">
        <div className="wrap twocol">
          <h2>What we do</h2>
          <ul className="bullets">
            {whatWeDo.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {team.length > 0 && (
        <section className="section" aria-labelledby="team-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="team-h">The people you deal with</h2>
            </div>
            <Team people={team} />
          </div>
        </section>
      )}

      <section className={`section${team.length > 0 ? " section--stone" : ""}`} id="office" aria-labelledby="office-h">
        <div className="wrap split">
          <div className="split__head">
            <h2 id="office-h">Based in Jeddah</h2>
            <p className="lede">
              Our office and our clients are in Jeddah. One commercial registration covers the whole Kingdom, so a
              company set up here can trade everywhere. If you are abroad, most of the setup can be prepared before you
              travel.
            </p>
          </div>
          <figure className="split__fig">
            <Photo name="jeddah-coast" sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw" />
            <figcaption>
              {photos["jeddah-coast"].place}.{" "}
              <a href="/credits#photo-credits">
                Photo: {photos["jeddah-coast"].credit.author}, {photos["jeddah-coast"].credit.licence}
              </a>
            </figcaption>
          </figure>
          <div className="split__body">
            <ContactList business={business} office={office} />
          </div>
        </div>
      </section>

      <section className="section section--sky">
        <div className="wrap">
          <div className="section-head">
            <h2>How an engagement runs</h2>
          </div>
          <ol className="steps steps--cols">
            {steps.map((s) => (
              <li key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>What we hold ourselves to</h2>
          </div>
          <ul className="promises">
            {principles.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Testimonials items={testimonials} />

      <CtaBand />
    </>
  );
}
