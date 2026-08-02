"use client";

import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { Logo } from "./Logo";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigare principală">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy-700 transition-colors hover:text-navy-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#hero"
            className="rounded-full bg-navy-800 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-900"
          >
            Programează-te
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-navy-700 md:hidden"
          aria-label={menuOpen ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-navy-100 px-4 py-4 md:hidden" aria-label="Navigare mobilă">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-navy-700 transition-colors hover:text-navy-900"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#hero"
              className="mt-2 rounded-full bg-navy-800 px-5 py-2 text-center text-sm font-medium text-white"
              onClick={() => setMenuOpen(false)}
            >
              Programează-te
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
