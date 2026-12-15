"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/types";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon, MenuIcon } from "./Icons";

export function Header({ nav, name }: { nav: NavItem[]; name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isCurrent = (href: string) =>
    href === "/saudi" ? pathname === "/saudi" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <Link href="/" className="brand" aria-label={`${name}, home`}>
          <img src="/mark.svg" alt="" width={34} height={30} />
          {name}
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <MenuIcon open={open} />
          Menu
        </button>
        <nav id="site-nav" className="nav" aria-label="Main" data-open={open}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <a className="btn btn--primary" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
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
          WhatsApp
        </a>
      </div>
    </header>
  );
}
