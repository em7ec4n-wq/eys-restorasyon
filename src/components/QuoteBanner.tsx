'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Phone } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export function QuoteBanner() {
  const { data } = useSiteStore();
  const telHref = `tel:+${data.settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <section className="relative bg-[#102D45] text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 lg:h-24 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0 78C240 112 480 28 760 66C1040 104 1260 40 1440 24V120H0V78Z" fill="#00A9B5" fillOpacity="0.24" />
          <path d="M0 98C310 60 620 118 960 82C1190 58 1340 62 1440 52V120H0V98Z" fill="#00A9B5" fillOpacity="0.48" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div className="max-w-xl">
            <h2 className="font-serif font-bold text-[28px] sm:text-[34px] lg:text-[40px] leading-tight text-white">
              Yüzeylerinizi birlikte yenileyelim.
            </h2>
            <p className="mt-3 text-[15px] lg:text-[16px] text-white/80 leading-relaxed">
              Küvet boyama, mastik uygulaması veya mermer silim cila için hemen arayın ya da
              ücretsiz keşif teklifi oluşturun.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={telHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/40 text-white font-semibold text-[15px] hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#FFDD00]" />
              <span>{data.settings.phoneDisplay}</span>
            </a>
            <Link
              href="/teklif-al"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-[#FFDD00] text-[#102D45] font-semibold text-[16px] shadow-[0_8px_24px_rgba(255,221,0,0.28)] hover:bg-[#F2D000] transition-colors"
            >
              <span>Teklif Al</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
