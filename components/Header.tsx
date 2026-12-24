"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Business, HeaderMenu, NavItem } from "@/content/types";
import { asset } from "@/lib/deploy";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, ChevronIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon } from "./Icons";

const LANGUAGE_NAMES: Record<string, string> = { en: "English", ar: "العربية", ur: "اردو" };

/** The contact line above the header. It scrolls away; the header stays. */
function TopBar({ business }: { business: Business }) {
  return (
    <aside className="topbar" aria-label="Contact details">
      <div className="wrap topbar__row">
        <a href={`tel:${business.phoneE164}`}>
          <PhoneIcon />
          {business.phoneDisplay}
        </a>
        <a href={`mailto:${business.email}`}>
          <MailIcon />
          {business.email}
        </a>
        <p className="topbar__end">
          <span>
            <PinIcon />
            {business.city}, {business.countryName}
          </span>
          <span className="topbar__langs">
            <span>We reply in</span>
            {business.languages.map((l) => (
              <span key={l.code} lang={l.code} dir={l.code === "en" ? undefined : "rtl"}>
                {LANGUAGE_NAMES[l.code] ?? l.name}
              </span>
            ))}
          </span>
        </p>
      </div>
    </aside>
  );
}

export function Header({ nav, menus, business }: { nav: NavItem[]; menus: HeaderMenu[]; business: Business }) {
  // Preview builds use folder URLs (/saudi/); compare without the trailing slash.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const navEl = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) {
        document.getElementById(`menu-btn-${menu}`)?.focus();
        setMenu(null);
      } else {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menu && navEl.current && !navEl.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open, menu]);

  // Hover opens a menu on devices with a real pointer; click and keyboard work everywhere.
  const hover = (id: string | null) => {
    if (!window.matchMedia("(hover: hover) and (min-width: 1100px)").matches) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMenu(id), id ? 60 : 180);
  };

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const holds = (m: HeaderMenu) => m.groups.some((g) => g.items.some((i) => i.href.split("#")[0] === pathname));

  return (
    <>
      <TopBar business={business} />
      <header className="site-header">
        <div className="wrap site-header__row">
          <Link href="/" className="brand" aria-label={`${business.name}, home`}>
            <img src={asset("/mark.svg")} alt="" width={38} height={34} />
            <span>{business.name}</span>
          </Link>
          <nav id="site-nav" className="nav" aria-label="Main" data-open={open} ref={navEl}>
            {menus.map((m) => (
              <div key={m.id} className="dd" onMouseEnter={() => hover(m.id)} onMouseLeave={() => hover(null)}>
                <button
                  id={`menu-btn-${m.id}`}
                  type="button"
                  className="dd__btn"
                  aria-expanded={menu === m.id}
                  aria-controls={`menu-${m.id}`}
                  data-current={holds(m) || undefined}
                  onClick={() => setMenu((x) => (x === m.id ? null : m.id))}
                >
                  {m.label}
                  <ChevronIcon />
                </button>
                <div
                  id={`menu-${m.id}`}
                  className="dd__panel"
                  data-open={menu === m.id}
                  data-wide={m.groups.length > 1 || undefined}
                >
                  {m.groups.map((g) => (
                    <div key={g.title} className="dd__group">
                      {m.groups.length > 1 && <p className="dd__title">{g.title}</p>}
                      <ul>
                        {g.items.map((i) => (
                          <li key={i.href}>
                            <Link href={i.href} aria-current={pathname === i.href ? "page" : undefined}>
                              <span>{i.label}</span>
                              {i.detail && <small>{i.detail}</small>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {m.all && (
                    <Link href={m.all.href} className="dd__all">
                      {m.all.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
            <div className="nav__cta">
              <a className="btn btn--wa btn--lg" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
                <ChatIcon />
                Message us on WhatsApp
              </a>
              <Link className="btn btn--line btn--lg" href="/cost-estimate">
                Get a cost estimate
              </Link>
            </div>
          </nav>
          <Link className="btn btn--line btn--sm site-header__estimate" href="/cost-estimate">
            Cost estimate
          </Link>
          <a
            className="btn btn--wa btn--sm site-header__cta"
            href={whatsappLink(generalMessage)}
            target="_blank"
            rel="noopener"
          >
            <ChatIcon />
            <span>WhatsApp</span>
          </a>
          <button
            ref={menuBtn}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <MenuIcon open={open} />
            <span className="visually-hidden">Menu</span>
          </button>
        </div>
      </header>
    </>
  );
}
