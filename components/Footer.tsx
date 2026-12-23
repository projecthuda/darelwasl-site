import Link from "next/link";
import type { Business, NavItem } from "@/content/types";
import { asset } from "@/lib/deploy";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, MailIcon, PinIcon } from "./Icons";

export function Footer({ business, groups }: { business: Business; groups: { title: string; items: NavItem[] }[] }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" className="brand brand--light">
              <img src={asset("/mark-light.svg")} alt="" width={38} height={34} />
              <span>{business.name}</span>
            </Link>
            <p>
              Company setup, activation and PRO/GRO services in Saudi Arabia, for foreign investors, entrepreneurs and
              GCC nationals. One adviser on WhatsApp, in English, Arabic or Urdu.
            </p>
            <address>
              <span>
                <PinIcon />
                {business.city}, {business.countryName}
              </span>
              <a href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
                <ChatIcon />
                WhatsApp {business.phoneDisplay}
              </a>
              <a href={`mailto:${business.email}`}>
                <MailIcon />
                {business.email}
              </a>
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
          <p>
            © {new Date().getFullYear()} {business.name}. Independent firm, not affiliated with any government
            authority.
          </p>
        </div>
      </div>
    </footer>
  );
}
