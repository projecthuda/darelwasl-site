import { ClientStrip } from "@/components/Clients";
import { ContactList, Team } from "@/components/Company";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/Sections";
import { getBusiness, getClients, getHowWeWork, getOffice, getTeam } from "@/lib/content";
import { breadcrumbGraph, pageMetadata } from "@/lib/seo";
import { independenceLine, logos } from "@/lib/logos";
import { photos } from "@/lib/photos";

export const metadata = pageMetadata({
  title: "About Dar El Wasl | Business Setup in Riyadh",
  absoluteTitle: true,
  description:
    "Dar El Wasl is a Riyadh-based business setup firm. We turn Saudi company setup into a written plan and a clear sequence, in English, Arabic or Urdu.",
  path: "/about",
});

const whatWeDo = [
  "Help you choose the right setup route for your case",
  "Turn the consultation into a written requirements checklist and a clear next step",
  "Coordinate formation and activation, then hand off cleanly for banking, accounting and baseline compliance",
];

const principles = [
  { title: "Clarity and sequencing", detail: "The correct order reduces delays and rework." },
  { title: "Written and reviewable", detail: "Requirements you can check, and clear next steps." },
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
  const [steps, business, office, team, clients] = await Promise.all([
    getHowWeWork(),
    getBusiness(),
    getOffice(),
    getTeam(),
    getClients(),
  ]);
  const trail = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];
  return (
    <>
      <JsonLd graph={[breadcrumbGraph(trail)]} />
      <PageHero
        image="stone"
        focus="50% 50%"
        trail={trail}
        title="Business setup consultants in Riyadh"
        lede="Dar El Wasl turns a Saudi company setup into a written plan, files every step of it, and stays on for the renewals. We work in English, Arabic and Urdu."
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
            <h2 id="office-h">Based in Riyadh</h2>
            <p className="lede">
              Close to the ministries that approve your company, and working across the Kingdom. If you are abroad, most
              of the setup can be prepared before you travel.
            </p>
          </div>
          <figure className="split__fig">
            <Photo
              name="kafd-plaza"
              sizes="(min-width: 1376px) 600px, (min-width: 1000px) 44vw, 92vw"
              focus="34% 50%"
            />
            <figcaption>
              {photos["kafd-plaza"].place}.{" "}
              <a href="#photo-credits">
                Photo: {photos["kafd-plaza"].credit.author}, {photos["kafd-plaza"].credit.licence}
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

      <section className="section section--sky">
        <div className="wrap twocol">
          <div id="photo-credits">
            <h2 className="credits-head">Picture credits</h2>
            <p className="muted mt-16">
              Photographs of Riyadh used on this site, from Wikimedia Commons. Our thanks to the photographers. The
              pictures of our checklist, cards, folders, guides, seal, keys and doorways are 3D renderings made for Dar
              El Wasl.
            </p>
            <ul className="credits mt-24">
              {Object.values(photos).map(({ credit }) => (
                <li key={credit.source}>
                  <strong>
                    <a href={credit.source} rel="noopener">
                      {credit.title}
                    </a>
                  </strong>{" "}
                  by {credit.author}, licensed{" "}
                  <a href={credit.licenceUrl} rel="license noopener">
                    {credit.licence}
                  </a>
                  . {credit.changes}
                </li>
              ))}
            </ul>
          </div>
          <div id="logo-credits">
            <h2 className="credits-head">Logos on this site</h2>
            <p className="muted mt-16">
              {independenceLine} Each is shown as its owner publishes it, trimmed only of empty margin.
            </p>
            <ul className="credits mt-24">
              {Object.values(logos).map((l) => (
                <li key={l.id}>
                  <strong>{l.name}</strong>, from{" "}
                  <a href={l.source} rel="noopener">
                    {l.publisher}
                  </a>
                  .
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
