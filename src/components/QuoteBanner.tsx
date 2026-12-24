'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export function QuoteBanner() {
  const { data } = useSiteStore();
  const telHref = `tel:+${data.settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <section className="bg-[#23211E] text-[#FAF8F4] border-t border-[#B88B4A]/30">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#D4B07A]">
              Ücretsiz Keşif &amp; Ön Fiyat
            </span>
            <h2 className="mt-2 font-serif font-semibold text-[32px] sm:text-[40px] leading-tight text-[#FAF8F4]">
              Küvetinizi veya mermerinizi birlikte yenileyelim.
            </h2>
            <p className="mt-2.5 text-[15px] text-[#FAF8F4]/75 leading-relaxed">
              Fotoğraf gönderin, aynı gün net fiyat ve randevu planlayalım.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={telHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-sm border border-[#D4B07A]/50 text-[#FAF8F4] font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4B07A]" />
              <span>{data.settings.phoneDisplay}</span>
            </a>
            <Link
              href="/teklif-al"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-sm bg-[#B88B4A] text-[#161514] font-bold text-sm uppercase tracking-wider hover:bg-[#D4B07A] transition-colors"
            >
              <span>Teklif Formu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
