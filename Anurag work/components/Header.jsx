"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/data/site";

function NavLink({ href, label, active, onClick }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
        active
          ? "bg-brand-primary text-white"
          : "text-slate-700 hover:bg-slate-100 hover:text-brand-primary"
      }`}
    >
      {label}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary text-sm font-bold text-white shadow-glow">
            AS
          </span>
          <div className="leading-tight">
            <p className="font-heading text-sm font-semibold text-brand-primary">
              A.S. Creative House
            </p>
            <p className="text-xs text-slate-500">Phygital Growth Agency</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                active={active}
              />
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact#lead-form"
            className="rounded-full bg-brand-accent px-5 py-2 text-sm font-semibold text-brand-primary transition hover:-translate-y-0.5 hover:shadow-glow"
          >
            Get Free Audit
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg border border-slate-300 p-2 text-slate-700 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}
            />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 lg:hidden">
          <div className="grid gap-2">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={active}
                  onClick={() => setMenuOpen(false)}
                />
              );
            })}
            <Link
              href="/contact#lead-form"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-full bg-brand-accent px-4 py-2 text-center text-sm font-semibold text-brand-primary"
            >
              Get Free Audit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
