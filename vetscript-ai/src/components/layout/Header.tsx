"use client";

import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-va-blue">VetScript</span>
          <span className="rounded bg-va-gold px-1.5 py-0.5 text-xs font-bold text-va-blue">
            AI
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/statement-generator"
            className="text-sm font-medium text-gray-600 hover:text-va-blue"
          >
            Statement Generator
          </Link>
          <Link
            href="/decoder"
            className="text-sm font-medium text-gray-600 hover:text-va-blue"
          >
            Letter Decoder
          </Link>
          <Link href="/statement-generator" className="btn-primary text-sm">
            Get Started Free
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 px-4 pb-4 md:hidden">
          <Link
            href="/statement-generator"
            className="block py-2 text-sm font-medium text-gray-600"
            onClick={() => setMobileOpen(false)}
          >
            Statement Generator
          </Link>
          <Link
            href="/decoder"
            className="block py-2 text-sm font-medium text-gray-600"
            onClick={() => setMobileOpen(false)}
          >
            Letter Decoder
          </Link>
        </div>
      )}
    </header>
  );
}
