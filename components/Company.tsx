import { business } from "@/content/site";
import type { Business, Office, Person } from "@/content/types";
import { asset } from "@/lib/deploy";
import { PhoneIcon } from "./Icons";

/** Every way to reach the firm. The street address joins the list once content/company.ts has one. */
export function ContactList({ business, office }: { business: Business; office: Office | null }) {
  return (
    <dl className="contact-list">
      <div>
        <dt>Phone and WhatsApp</dt>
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
            `${business.city}, ${business.countryName}`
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

/** The second button beside WhatsApp, on the dark top of a page. */
export const CallButton = () => (
  <a className="btn btn--ghost btn--lg" href={`tel:${business.phoneE164}`}>
    <PhoneIcon />
    Call
  </a>
);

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
