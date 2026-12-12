"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ElBahriLogo from "./ElBahriLogo";

const links = [
  { label: "Marine Map", href: "/map" },
  { label: "History", href: "/history" },
  { label: "Notifications", href: "/notifications" },
];

export default function ProfileNavbar() {
  const pathname = usePathname();

  return (
    <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl bg-white px-6 py-3 shadow-md">
      {/* Logo */}
      <Link
        href="/map"
        className="flex shrink-0 items-center gap-2 text-[#0a3a85]"
        aria-label="El Bahri home"
      >
        <ElBahriLogo />
        <span className="font-serif text-xl italic">El Bahri</span>
      </Link>

      {/* Navigation */}
      <ul className="hidden items-center gap-3 text-[11px] font-medium text-navy sm:flex">
        {links.map((l) => {
          const active = pathname.startsWith(l.href);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-1.5 transition ${
                  active ? "bg-aqua font-semibold text-white" : "hover:text-sky-600"
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Profile */}
      <Link
        href="/profile"
        className="rounded-full bg-navy px-5 py-2 text-[11px] font-semibold text-white"
      >
        My Profile
      </Link>
    </nav>
  );
}