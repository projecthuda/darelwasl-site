import Link from "next/link";
import type { Business, NavItem } from "@/content/types";
import { asset } from "@/lib/deploy";

export function Footer({ business, groups }: { business: Business; groups: { title: string; items: NavItem[] }[] }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div>
            <Link href="/" className="brand">
              <img src={asset("/mark.svg")} alt="" width={30} height={27} />
              {business.name}
            </Link>
            <p className="muted mt-16">
              Business setup, activation and PRO/GRO services in Saudi Arabia.
            </p>
            <address>
              <span>
                {business.city}, {business.countryName}
              </span>
              <a href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </address>
          </div>
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href}>{i.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="site-footer__legal">
          <p>{business.disclaimer}</p>
          <p>© {new Date().getFullYear()} {business.name}</p>
        </div>
      </div>
    </footer>
  );
}
