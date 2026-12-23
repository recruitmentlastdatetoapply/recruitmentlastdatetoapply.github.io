'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { REPORT_URL } from '@/lib/config';

const NAV = [
  { href: '/#closing-soon', label: 'Last dates' },
  { href: '/how-we-check-dates/', label: 'How we check' },
  { href: '/about/', label: 'About' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="sticky top-0 z-40">
      <header className="h-16 max-h-16 bg-white border-b border-gray-200">
        <div className="max-w-[1120px] h-full mx-auto px-4 sm:px-5 flex items-center justify-between gap-3">
          {/* [1] Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 min-w-0 shrink"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny local static SVG mark */}
            <img
              src="/images/logos/logo.svg"
              alt=""
              width={34}
              height={34}
              className="w-[34px] h-[34px] shrink-0 rounded-lg"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="block font-black text-sm sm:text-base text-gray-900 leading-tight truncate">
                <span className="sm:hidden">Recruitment Last Date</span>
                <span className="hidden sm:inline">Recruitment Last Date To Apply</span>
              </span>
              <span className="hidden sm:block text-xs text-gray-500 leading-tight truncate">
                Checked against official notices
              </span>
            </span>
          </Link>

          {/* [2] Desktop nav + Mobile-optimized collapsible menu */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-1 text-sm font-semibold shrink-0">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="px-2.5 py-2 rounded-md text-gray-700 hover:bg-gray-100 whitespace-nowrap"
              >
                {n.label}
              </Link>
            ))}
            <a
              href={REPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-2 rounded-md text-blue-700 hover:bg-blue-50 whitespace-nowrap"
            >
              Report a wrong date
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-main-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-gray-300 bg-gray-50 text-xs font-bold text-gray-900 hover:bg-gray-100 shrink-0"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      {open && (
        <nav
          id="mobile-main-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-b border-gray-200 bg-white shadow-lg"
        >
          <ul className="max-w-[1120px] mx-auto px-4 py-2 divide-y divide-gray-100 text-sm font-semibold">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-gray-800 hover:text-blue-700"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={REPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block py-3 text-blue-700 hover:underline"
              >
                Report a wrong date ↗
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
