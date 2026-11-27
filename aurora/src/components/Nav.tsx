"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import t from "@/i18n/es.json";

const ITEMS = [
  { href: "/", label: t.nav.home },
  { href: "/log", label: t.nav.log },
  { href: "/calendar", label: t.nav.calendar },
  { href: "/move", label: t.nav.move },
  { href: "/wellbeing", label: t.nav.well },
  { href: "/achievements", label: t.nav.achievements },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav" aria-label="Principal">
      {ITEMS.map((i) => (
        <Link key={i.href} href={i.href} aria-current={path === i.href ? "page" : undefined}>
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
