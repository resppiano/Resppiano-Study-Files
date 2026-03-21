"use client";

import Link from "next/link";
import { useState } from "react";
import { DarkModeToggle } from "@/components/home/DarkModeToggle";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-va-blue dark:text-blue-300">VetScript</span>
          <span className="rounded bg-va-gold px-1.5 py-0.5 text-xs font-bold text-va-blue">
            AI
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/statement-generator"
            className="text-sm font-medium text-gray-600 hover:text-va-blue dark:text-gray-300 dark:hover:text-blue-400"
          >
            Statement Generator
          </Link>
          <Link
            href="/decoder"
            className="text-sm font-medium text-gray-600 hover:text-va-blue dark:text-gray-300 dark:hover:text-blue-400"
          >
            Letter Decoder
          </Link>
          <DarkModeToggle />
          <Link href="/statement-generator" className="btn-primary text-sm">
            Get Started Free
          </Link>
        </div>

        {/* Mobile toggle + dark mode */}
        <div className="flex items-center gap-2 md:hidden">
          <DarkModeToggle />
          <button
            className="touch-target"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="h-6 w-6 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 px-4 pb-4 dark:border-gray-700 md:hidden">
          <Link
            href="/statement-generator"
            className="block py-3 text-sm font-medium text-gray-600 dark:text-gray-300 touch-target"
            onClick={() => setMobileOpen(false)}
          >
            Statement Generator
          </Link>
          <Link
            href="/decoder"
            className="block py-3 text-sm font-medium text-gray-600 dark:text-gray-300 touch-target"
            onClick={() => setMobileOpen(false)}
          >
            Letter Decoder
          </Link>
          <Link
            href="/statement-generator"
            className="btn-primary mt-2 block text-center text-sm touch-target"
            onClick={() => setMobileOpen(false)}
          >
            Get Started Free
          </Link>
        </div>
      )}
    </header>
  );
}
