import type { Business, Office, Person } from "@/content/types";
import { asset } from "@/lib/deploy";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

/** Every way to reach the firm. The street address joins the list once content/company.ts has one. */
export function ContactList({ business, office }: { business: Business; office: Office | null }) {
  return (
    <dl className="contact-list">
      <div>
        <dt>WhatsApp</dt>
        <dd>
          <a href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
            {business.phoneDisplay}
          </a>
        </dd>
      </div>
      <div>
        <dt>Phone</dt>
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
        <dt>{office ? "Office" : "Based in"}</dt>
        <dd>
          {office ? (
            <>
              {office.address}
              {office.map && (
                <>
                  {" "}
                  <a href={office.map} target="_blank" rel="noopener">
                    See it on the map
                  </a>
                </>
              )}
            </>
          ) : (
            `${business.city}, ${business.countryName}. We work across the Kingdom.`
          )}
        </dd>
      </div>
      {office?.hours && (
        <div>
          <dt>Open</dt>
          <dd>{office.hours}</dd>
        </div>
      )}
      <div>
        <dt>Languages</dt>
        <dd>{business.languages.map((l) => l.name).join(", ")}</dd>
      </div>
    </dl>
  );
}

/** The people behind the advice. Hidden until content/company.ts names them. */
export function Team({ people }: { people: Person[] }) {
  if (people.length === 0) return null;
  return (
    <ul className="team">
      {people.map((p) => (
        <li key={p.name}>
          {p.photo && (
            <img
              src={asset(`/team/${p.photo}`)}
              alt={p.name}
              width={640}
              height={800}
              loading="lazy"
              decoding="async"
            />
          )}
          <h3>{p.name}</h3>
          <p>{p.role}</p>
          {p.languages && <p className="muted">{p.languages}</p>}
        </li>
      ))}
    </ul>
  );
}
