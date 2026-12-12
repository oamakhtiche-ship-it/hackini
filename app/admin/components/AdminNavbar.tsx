"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lora } from "next/font/google";

const logoFont = Lora({ subsets: ["latin"], style: ["italic"], weight: ["500"] });

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/users", label: "User Management" },
];

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export default function AdminNavbar() {
  const pathname = usePathname();

  return (
    <header className="ad-navbar">
      <Link href="/admin/dashboard" className={`ad-logo ${logoFont.className}`} aria-label="El Bahri">
        <svg width="38" height="22" viewBox="0 0 38 22" fill="none" aria-hidden="true">
          <path d="M2 11C8 2 20 1 27 8l9-6-3 9 3 9-9-6C20 21 8 20 2 11z" fill="currentColor" />
          <path d="M16 6c2 3 2 7 0 10" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="9" cy="9.5" r="1.6" fill="#fff" />
        </svg>
        <span>El Bahri</span>
      </Link>

      <nav className="ad-nav" aria-label="Navigation principale">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`ad-nav-link ${isActive(pathname, href) ? "is-active" : ""}`}
            aria-current={isActive(pathname, href) ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>

      <Link href="/admin/profile" className="ad-profile-btn">
        My Profile
      </Link>
    </header>
  );
}