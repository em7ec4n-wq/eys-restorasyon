'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

const NAV_ITEMS = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Küvet Boyama', href: '/hizmetler/kuvet-boyama' },
  { label: 'Mastik Uygulama', href: '/hizmetler/mastik-uygulama' },
  { label: 'Mermer Silim & Cila', href: '/hizmetler/mermer-silim-cila' },
  { label: 'Öncesi & Sonrası', href: '/oncesi-sonrasi' },
  { label: 'İletişim', href: '/iletisim' },
];

export function EysLogo({ light = false }: { light?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center font-serif font-bold text-lg tracking-wider border ${
          light
            ? 'bg-[#23211E] border-[#B88B4A]/50 text-[#D4B07A]'
            : 'bg-[#161514] border-[#B88B4A]/40 text-[#D4B07A]'
        }`}
      >
        EYS
      </div>
      <div className="leading-none">
        <span
          className={`block font-serif font-bold text-[20px] lg:text-[22px] tracking-[0.04em] ${
            light ? 'text-[#FAF8F4]' : 'text-[#161514]'
          }`}
        >
          EYS RESTORASYON
        </span>
        <span
          className={`block mt-1 text-[9.5px] font-semibold tracking-[0.18em] uppercase ${
            light ? 'text-[#D4B07A]' : 'text-[#8C6A38]'
          }`}
        >
          Küvet • Mastik • Mermer Cila
        </span>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const { data } = useSiteStore();
  const { settings } = data;
  const [mobileOpen, setMobileOpen] = useState(false);
  const telHref = `tel:+${settings.whatsappNumber.replace(/\D/g, '')}`;

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#161514]/10">
      {/* Slim Architectural Top Bar */}
      <div className="hidden md:block bg-[#161514] text-[#FAF8F4]/80 text-[12px]">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D4B07A]" />
              <span>Kepez / Antalya — Türkiye Geneli Hizmet</span>
            </span>
            <span className="text-white/25">|</span>
            <span>{settings.workingHours}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#D4B07A] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{settings.instagramHandle}</span>
            </a>
            <a
              href={settings.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#D4B07A] transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
              <span>{settings.facebookName}</span>
            </a>
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#D4B07A] hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{settings.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Editorial Navigation */}
      <div className="mx-auto max-w-[1320px] h-[72px] lg:h-[84px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <Link href="/" aria-label="EYS Restorasyon Ana Sayfa">
          <EysLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Ana menü">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[14px] tracking-wide transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#161514] font-semibold'
                    : 'text-[#57534E] hover:text-[#161514] font-medium'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#B88B4A]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/teklif-al"
            className="px-6 py-2.5 rounded-sm bg-[#161514] text-[#FAF8F4] text-[13px] font-semibold tracking-wider uppercase hover:bg-[#B88B4A] transition-colors"
          >
            Teklif Al
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#161514] hover:bg-[#F2ECE4]"
          aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F4] border-t border-[#161514]/10 shadow-xl">
          <nav className="px-5 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 rounded-lg text-[15px] ${
                    active
                      ? 'bg-[#F2ECE4] text-[#161514] font-semibold border-l-2 border-[#B88B4A]'
                      : 'text-[#57534E] hover:bg-[#F2ECE4]/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#161514]/10 flex flex-col gap-2">
              <a
                href={telHref}
                className="w-full text-center py-3 rounded-sm border border-[#161514]/20 text-[#161514] font-semibold text-sm"
              >
                {settings.phoneDisplay}
              </a>
              <Link
                href="/teklif-al"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center py-3 rounded-sm bg-[#161514] text-[#FAF8F4] font-semibold text-sm uppercase tracking-wider"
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
