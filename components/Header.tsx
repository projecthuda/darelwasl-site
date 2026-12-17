"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Business, MenuGroup, NavItem } from "@/content/types";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, ChevronIcon, MailIcon, MenuIcon, PinIcon } from "./Icons";
import { asset } from "@/lib/deploy";

const ROUTE_PAGES = ["/saudi/foreign-investors", "/saudi/entrepreneur", "/saudi/gcc"];
const SERVICE_PAGES = ["/saudi/activation", "/saudi/pro-services", "/saudi/more-services"];

export function Header({
  nav,
  services,
  business,
}: {
  nav: NavItem[];
  services: MenuGroup[];
  business: Business;
}) {
  // Preview builds use folder URLs (/saudi/); compare without the trailing slash.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const svcBtn = useRef<HTMLButtonElement>(null);
  const svcWrap = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open && !svcOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (svcOpen) {
        setSvcOpen(false);
        svcBtn.current?.focus();
      } else {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (svcOpen && svcWrap.current && !svcWrap.current.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open, svcOpen]);

  const isCurrent = (href: string) =>
    href === "/saudi"
      ? pathname === "/saudi" || ROUTE_PAGES.includes(pathname)
      : pathname === href || pathname.startsWith(`${href}/`);
  const inServices = SERVICE_PAGES.some((p) => pathname === p);

  // Hover opens the menu on devices with a real pointer; click and keyboard work everywhere.
  const hover = (next: boolean) => {
    if (!window.matchMedia("(hover: hover) and (min-width: 1181px)").matches) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setSvcOpen(next), next ? 60 : 180);
  };

  return (
    <>
      <aside className="topbar" aria-label="Contact details">
        <div className="wrap topbar__row">
          <p className="topbar__place">
            <PinIcon />
            {business.city}, {business.countryName}
          </p>
          <p className="topbar__langs">
            Service in English · <span lang="ar">العربية</span> · <span lang="ur">اردو</span>
          </p>
          <a className="topbar__link" href={`mailto:${business.email}`}>
            <MailIcon />
            {business.email}
          </a>
          <a className="topbar__link" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
            <ChatIcon />
            WhatsApp {business.phoneDisplay}
          </a>
        </div>
      </aside>
      <header className="site-header">
        <div className="wrap site-header__row">
          <Link href="/" className="brand" aria-label={`${business.name}, home`}>
            <img src={asset("/mark.svg")} alt="" width={38} height={34} />
            <span>
              {business.name}
              <small>Business setup · Saudi Arabia</small>
            </span>
          </Link>
          <nav id="site-nav" className="nav" aria-label="Main" data-open={open}>
            <div
              className="svc"
              ref={svcWrap}
              onMouseEnter={() => hover(true)}
              onMouseLeave={() => hover(false)}
            >
              <button
                ref={svcBtn}
                type="button"
                className="svc__btn"
                aria-expanded={svcOpen}
                aria-controls="svc-panel"
                data-current={inServices || undefined}
                onClick={() => setSvcOpen((o) => !o)}
              >
                Services
                <ChevronIcon />
              </button>
              <div id="svc-panel" className="svc__panel" data-open={svcOpen}>
                <div className="svc__groups">
                  {services.map((g) => (
                    <div key={g.title} className="svc__group">
                      <p className="svc__title">{g.title}</p>
                      <ul>
                        {g.items.map((i) => (
                          <li key={i.href}>
                            <Link href={i.href} aria-current={pathname === i.href ? "page" : undefined}>
                              <span>{i.label}</span>
                              <small>{i.detail}</small>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="svc__aside">
                  <p className="svc__aside-h">Not sure where to start?</p>
                  <p>Send us your activity and who owns the company. We reply with the route that fits.</p>
                  <a className="btn btn--primary btn--sm" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
                    <ChatIcon />
                    Start on WhatsApp
                  </a>
                </div>
              </div>
            </div>
            {nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
            <a className="btn btn--primary nav__cta" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
              <ChatIcon />
              Start on WhatsApp
            </a>
          </nav>
          <a
            className="btn btn--primary site-header__cta"
            href={whatsappLink(generalMessage)}
            target="_blank"
            rel="noopener"
          >
            <ChatIcon />
            Start on WhatsApp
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
            Menu
          </button>
        </div>
      </header>
    </>
  );
}
