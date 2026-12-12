"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lora } from "next/font/google";

const logoFont = Lora({ subsets: ["latin"], style: ["italic"], weight: ["500"] });

const links = [
  { href: "/expert/dashboard", label: "Dashboard" },
  { href: "/expert/species", label: "Fish species" },
  { href: "/expert/regions", label: "Fishing regions" },
  { href: "/notification", label: "Notifications" },
];

export default function FisherNavbar() {
  const pathname = usePathname();

  return (
    <header className="nt-navbar">
      <Link href="/expert/dashboard" className={`nt-logo ${logoFont.className}`} aria-label="El Bahri">
        <svg width="38" height="22" viewBox="0 0 38 22" fill="none" aria-hidden="true">
          <path d="M2 11C8 2 20 1 27 8l9-6-3 9 3 9-9-6C20 21 8 20 2 11z" fill="currentColor" />
          <path d="M16 6c2 3 2 7 0 10" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="9" cy="9.5" r="1.6" fill="#fff" />
        </svg>
        <span>El Bahri</span>
      </Link>

      <nav className="nt-nav" aria-label="Navigation principale">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`nt-nav-link ${pathname === href ? "is-active" : ""}`}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>

      <Link href="/expert/profile" className="nt-profile-btn">
        My Profile
      </Link>
    </header>
  );
}