'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Küvet Boyama', href: '/hizmetler/kuvet-boyama' },
  { label: 'Mastik Uygulama', href: '/hizmetler/mastik-uygulama' },
  { label: 'Mermer Silim & Cila', href: '/hizmetler/mermer-silim-cila' },
  { label: 'Öncesi & Sonrası', href: '/oncesi-sonrasi' },
  { label: 'İletişim', href: '/iletisim' },
];

export function EysLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 48 48"
        className={compact ? 'w-9 h-9 shrink-0' : 'w-11 h-11 lg:w-12 lg:h-12 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="13" fill="#102D45" />
        <path
          d="M10 27C10 25.3431 11.3431 24 13 24H35C36.6569 24 38 25.3431 38 27V28.5C38 33.1944 34.1944 37 29.5 37H18.5C13.8056 37 10 33.1944 10 28.5V27Z"
          fill="#FFFFFF"
        />
        <path
          d="M15 24V15.5C15 13.567 16.567 12 18.5 12H20C21.933 12 23.5 13.567 23.5 15.5V16.5"
          stroke="#00A9B5"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M28 15L30.2 12.8M33 18.5L36 17.5M30.5 19.5L32.5 21.5"
          stroke="#FFDD00"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M13 31.5C19 34 29 34 35 31.5" stroke="#00A9B5" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <div className="leading-none">
        <div className="flex items-baseline gap-1.5">
          <span className="font-serif font-extrabold text-[19px] lg:text-[22px] tracking-tight text-[#102D45]">
            EYS
          </span>
          <span className="font-serif font-bold text-[15px] lg:text-[17px] tracking-wide text-[#00A9B5]">
            RESTORASYON
          </span>
        </div>
        <p className="mt-1 text-[10px] lg:text-[11px] font-medium tracking-wider uppercase text-[#102D45]/65">
          Küvet Boyama • Mastik • Mermer Cila
        </p>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#102D45]/8 shadow-[0_2px_12px_rgba(16,45,69,0.04)]">
      <div className="relative mx-auto max-w-[1280px] h-[72px] lg:h-[96px] px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        <div className="flex items-center gap-5 lg:gap-7 relative z-10">
          <Link
            href="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9B5] rounded-lg"
            aria-label="EYS Restorasyon Ana Sayfa"
          >
            <EysLogo />
          </Link>
          <span className="hidden lg:block h-8 w-px bg-[#102D45]/15" aria-hidden="true" />
        </div>

        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8 relative z-10 mr-auto ml-7"
          aria-label="Ana menü"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[14.5px] font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#102D45] font-semibold'
                    : 'text-[#102D45]/80 hover:text-[#00A9B5]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[3.5px] rounded-full bg-[#FFDD00]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#102D45] hover:bg-[#E5F5F7] transition-colors"
          aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Right-side Turquoise Wave Detail on Desktop */}
      <div
        className="hidden xl:block pointer-events-none absolute top-0 right-0 h-full w-[260px] overflow-hidden"
        aria-hidden="true"
      >
        <svg viewBox="0 0 260 96" fill="none" className="w-full h-full" preserveAspectRatio="none">
          <path d="M70 96C120 92 160 62 200 32C225 12 245 4 260 0V96H70Z" fill="#E5F5F7" />
          <path d="M125 96C168 88 198 60 226 32C242 16 252 10 260 8V96H125Z" fill="#00A9B5" fillOpacity="0.92" />
        </svg>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#102D45]/10 shadow-xl">
          <nav className="px-5 py-4 flex flex-col gap-1" aria-label="Mobil menü">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                    active
                      ? 'bg-[#E5F5F7] text-[#102D45] font-semibold border-l-4 border-[#FFDD00]'
                      : 'text-[#102D45]/85 hover:bg-[#E5F5F7]/60'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#102D45]/10">
              <Link
                href="/teklif-al"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center py-3 px-5 rounded-full bg-[#FFDD00] text-[#102D45] font-semibold text-sm hover:bg-[#F2D000] transition-colors"
              >
                Ücretsiz Teklif Al
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
