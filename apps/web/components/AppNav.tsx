"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/generate", label: "Generate" },
  { href: "/import", label: "Import" },
  { href: "/discover", label: "Discover" }
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <header className="app-nav">
      <Link className="app-brand" href="/">
        <img src="/opendinq-logo-web.png" alt="OpenDinq" />
      </Link>
      <nav className="app-nav-links" aria-label="Primary">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? "active" : undefined}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
