'use client';

import React, { useState } from 'react';
import { ChevronDown, MessageCircle, ArrowRight } from 'lucide-react';
import { TURKEY_CITIES, SERVICE_TYPES, SPACE_TYPES } from '@/data/cities';
import { useSiteStore } from '@/lib/store';

export function ServiceFinder() {
  const { buildWhatsAppUrl } = useSiteStore();
  const [serviceType, setServiceType] = useState<string>('Küvet Boyama & Yenileme');
  const [spaceType, setSpaceType] = useState<string>('Otel / Tatil Köyü');
  const [city, setCity] = useState<string>('Antalya');

  const whatsappMessage = `Merhaba EYS Restorasyon, hizmetleriniz hakkında bilgi ve fiyat almak istiyorum.
Hizmet: ${serviceType}
Mekan: ${spaceType}
Şehir: ${city}
Keşif ve fiyatlandırma hakkında bilgi alabilir miyim?`;

  return (
    <section className="py-12 lg:py-16 bg-[#F2ECE4] border-y border-[#161514]/10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="bg-white border border-[#161514]/12 rounded-sm p-6 lg:p-8 shadow-[0_14px_36px_rgba(22,21,20,0.06)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-6 border-b border-[#161514]/10">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B88B4A]">
                Hızlı Fiyat &amp; Keşif Aracı
              </span>
              <h2 className="mt-1 font-serif font-semibold text-2xl sm:text-3xl text-[#161514]">
                İhtiyacınızı Seçin, WhatsApp&apos;tan Anında Fiyat Alın.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#57534E]">
              Antalya merkezli ekibimizle 81 ile hizmet veriyoruz.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-3">
              <label htmlFor="sf-srv" className="block text-[11px] font-bold uppercase tracking-widest text-[#57534E] mb-2">
                Hizmet Türü
              </label>
              <div className="relative">
                <select
                  id="sf-srv"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full appearance-none bg-[#FAF8F4] border border-[#161514]/15 rounded-sm px-4 py-3.5 pr-10 text-sm font-semibold text-[#161514] focus:outline-none focus:border-[#B88B4A]"
                >
                  {SERVICE_TYPES.filter((s) => s.value !== 'Tümü').map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#B88B4A] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="sf-space" className="block text-[11px] font-bold uppercase tracking-widest text-[#57534E] mb-2">
                Mekan Türü
              </label>
              <div className="relative">
                <select
                  id="sf-space"
                  value={spaceType}
                  onChange={(e) => setSpaceType(e.target.value)}
                  className="w-full appearance-none bg-[#FAF8F4] border border-[#161514]/15 rounded-sm px-4 py-3.5 pr-10 text-sm font-semibold text-[#161514] focus:outline-none focus:border-[#B88B4A]"
                >
                  {SPACE_TYPES.map((sp) => (
                    <option key={sp} value={sp}>
                      {sp}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#B88B4A] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="sf-city" className="block text-[11px] font-bold uppercase tracking-widest text-[#57534E] mb-2">
                Şehir
              </label>
              <div className="relative">
                <select
                  id="sf-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full appearance-none bg-[#FAF8F4] border border-[#161514]/15 rounded-sm px-4 py-3.5 pr-10 text-sm font-semibold text-[#161514] focus:outline-none focus:border-[#B88B4A]"
                >
                  {TURKEY_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#B88B4A] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="lg:col-span-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-sm bg-[#161514] text-[#D4B07A] font-bold text-sm uppercase tracking-wider hover:bg-[#B88B4A] hover:text-[#161514] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Teklif İste</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
