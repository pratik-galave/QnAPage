"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { useAuthStore } from "@/store/Auth";

type NavLink = { href: string; label: string; matchPrefix?: boolean };

function NavItem({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={
        "rounded-md px-3 py-2 text-sm font-medium transition-colors " +
        (active ? "bg-white/10 text-white" : "text-white/80 hover:text-white hover:bg-white/10")
      }
    >
      {label}
    </Link>
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const { session, logout } = useAuthStore();

  const links: NavLink[] = [
    { href: "/", label: "Home" },
    { href: "/questions", label: "Questions", matchPrefix: true },
  ];

  const authLinks: NavLink[] = session
    ? []
    : [
        { href: "/login", label: "Login" },
        { href: "/register", label: "Register" },
      ];

  const isActive = (link: NavLink) => {
    if (link.matchPrefix) return pathname.startsWith(link.href);
    return pathname === link.href;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <Link href="/" className="text-base font-semibold text-white">
          Stackflow
        </Link>
        <div className="flex items-center gap-1">
          {links.map((l) => (
            <NavItem key={l.href} href={l.href} label={l.label} active={isActive(l)} />
          ))}
          {authLinks.map((l) => (
            <NavItem key={l.href} href={l.href} label={l.label} active={isActive(l)} />
          ))}
          {session && (
            <button
              onClick={() => logout()}
              className="ml-2 rounded-md bg-red-600/80 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
