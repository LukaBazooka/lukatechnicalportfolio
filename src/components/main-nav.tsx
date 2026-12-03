"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export function MainNav() {
  const pathname = usePathname();
  return <nav className="main-nav" aria-label="Main navigation">
    {links.map(({ href, label }) => {
      const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
      return <Link key={href} href={href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>{href === "/work" && <span className="nav-work-dot" aria-hidden="true" />}{label}</Link>;
    })}
  </nav>;
}
