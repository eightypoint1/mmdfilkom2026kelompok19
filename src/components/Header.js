'use client';

import { useState } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/profil/', label: 'Profil' },
  { href: '/pemerintahan/', label: 'Pemerintahan' },
  { href: '/berita/', label: 'Berita' },
  { href: '/potensi/', label: 'Potensi' },
  { href: '/kontak/', label: 'Kontak' },
];

/**
 * @param {{ namaDesa: string, kecamatan: string, kabupaten: string }} props
 */
export default function Header({ namaDesa, kecamatan, kabupaten }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      <div className="bg-instansi-blue text-white">
        <div className="mx-auto flex max-w-container items-center gap-3 px-4 py-3">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs text-white/70"
          >
            Lambang
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold sm:text-base">
              Pemerintah {namaDesa}
            </p>
            <p className="truncate text-xs text-white/80 sm:text-sm">
              {kecamatan}, {kabupaten}
            </p>
          </div>
        </div>
      </div>

      <div className="flex h-1.5 w-full" aria-hidden="true">
        <div className="flex-1 bg-instansi-merah" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-instansi-merah" />
      </div>

      <nav className="border-b border-gray-200 bg-white" aria-label="Navigasi utama">
        <div className="mx-auto flex max-w-container items-center justify-between px-4 py-2">
          <span className="text-sm font-semibold text-instansi-blue sm:hidden">
            Menu
          </span>

          <ul className="hidden gap-6 sm:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 text-sm font-medium text-gray-700 hover:text-instansi-blue"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="rounded p-2 text-gray-700 sm:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">Buka menu navigasi</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <ul id="menu-mobile" className="border-t border-gray-200 sm:hidden">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-instansi-blue"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
