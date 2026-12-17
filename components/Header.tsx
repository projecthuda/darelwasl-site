"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/types";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, MenuIcon } from "./Icons";
import { asset } from "@/lib/deploy";

const ROUTE_PAGES = ["/saudi/foreign-investors", "/saudi/entrepreneur", "/saudi/gcc"];

export function Header({ nav, name }: { nav: NavItem[]; name: string }) {
  // Preview builds use folder URLs (/saudi/); compare without the trailing slash.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/saudi"
      ? pathname === "/saudi" || ROUTE_PAGES.includes(pathname)
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <Link href="/" className="brand" aria-label={`${name}, home`}>
          <img src={asset("/mark.svg")} alt="" width={34} height={30} />
          {name}
        </Link>
        <nav id="site-nav" className="nav" aria-label="Main" data-open={open}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <a className="btn btn--primary nav__cta" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
            <ChatIcon />
            Message us on WhatsApp
          </a>
        </nav>
        <a
          className="btn btn--primary btn--sm site-header__cta"
          href={whatsappLink(generalMessage)}
          target="_blank"
          rel="noopener"
        >
          <ChatIcon />
          Message us on WhatsApp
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
  );
}
