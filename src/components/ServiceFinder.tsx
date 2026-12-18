'use client';

import React, { useState, useMemo } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Paintbrush,
  Building2,
  MapPin,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import { TURKEY_CITIES, SERVICE_TYPES, SPACE_TYPES } from '@/data/cities';
import { useSiteStore } from '@/lib/store';

export function ServiceFinder() {
  const { buildWhatsAppUrl } = useSiteStore();
  const [serviceType, setServiceType] = useState<string>('Küvet Boyama & Yenileme');
  const [spaceType, setSpaceType] = useState<string>('Otel / Tatil Köyü');
  const [city, setCity] = useState<string>('Antalya');

  const summaryText = useMemo(() => {
    return `${serviceType} • ${spaceType} • ${city}`;
  }, [serviceType, spaceType, city]);

  const whatsappMessage = `Merhaba EYS Restorasyon, hizmetleriniz hakkında bilgi ve fiyat almak istiyorum.
Hizmet türü: ${serviceType}
Mekan türü: ${spaceType}
Şehir: ${city}
Keşif ve fiyatlandırma hakkında bilgi alabilir miyim?`;

  return (
    <section className="relative py-14 lg:py-20 bg-gradient-to-b from-white via-[#F7FCFD] to-white overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#00A9B5]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E5F5F7] text-[#00A9B5] text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hızlı Teklif &amp; Hizmet Seçici</span>
            </span>
            <h2 className="mt-3 font-serif font-bold text-[28px] sm:text-[36px] lg:text-[42px] text-[#102D45] leading-tight">
              İhtiyacınız olan hizmeti seçin.
            </h2>
            <div className="mt-3 w-16 h-[3.5px] rounded-full bg-[#FFDD00]" />
            <p className="mt-4 text-[15px] lg:text-[16px] text-[#102D45]/75 leading-relaxed">
              Küvet boyama, mastik uygulaması veya mermer silim cila hizmetini seçin; tek tıkla
              WhatsApp üzerinden hızlı fiyat ve randevu alın.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SERVICE_TYPES.filter((s) => s.value !== 'Tümü').map((st) => {
              const active = serviceType === st.value;
              return (
                <button
                  key={st.value}
                  type="button"
                  onClick={() => setServiceType(st.value)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#102D45] text-white shadow-[0_6px_16px_rgba(16,45,69,0.2)]'
                      : 'bg-white text-[#102D45]/80 border border-[#102D45]/12 hover:border-[#00A9B5] hover:text-[#00A9B5]'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 relative rounded-[20px] p-[1.5px] bg-gradient-to-r from-[#00A9B5]/35 via-[#00A9B5]/15 to-[#FFDD00]/45 shadow-[0_18px_48px_rgba(16,45,69,0.08)]">
          <div className="bg-gradient-to-br from-[#E5F5F7] via-[#F3FBFC] to-[#E3F4F7] rounded-[19px] p-5 sm:p-6 lg:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-end">
              <div className="lg:col-span-3">
                <label
                  htmlFor="finder-service"
                  className="flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#102D45]/75 mb-2"
                >
                  <Paintbrush className="w-3.5 h-3.5 text-[#00A9B5]" />
                  <span>Hizmet Türü</span>
                </label>
                <div className="relative group">
                  <select
                    id="finder-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full appearance-none bg-white/95 border border-[#102D45]/12 rounded-2xl px-4 py-3.5 pr-11 text-[14.5px] text-[#102D45] font-semibold shadow-2xs hover:border-[#00A9B5] focus:outline-none focus:ring-2 focus:ring-[#00A9B5]/40 cursor-pointer"
                  >
                    {SERVICE_TYPES.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-[#E5F5F7] text-[#102D45] flex items-center justify-center group-hover:bg-[#00A9B5] group-hover:text-white transition-colors">
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="finder-space"
                  className="flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#102D45]/75 mb-2"
                >
                  <Building2 className="w-3.5 h-3.5 text-[#00A9B5]" />
                  <span>Mekan Türü</span>
                </label>
                <div className="relative group">
                  <select
                    id="finder-space"
                    value={spaceType}
                    onChange={(e) => setSpaceType(e.target.value)}
                    className="w-full appearance-none bg-white/95 border border-[#102D45]/12 rounded-2xl px-4 py-3.5 pr-11 text-[14.5px] text-[#102D45] font-semibold shadow-2xs hover:border-[#00A9B5] focus:outline-none focus:ring-2 focus:ring-[#00A9B5]/40 cursor-pointer"
                  >
                    {SPACE_TYPES.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-[#E5F5F7] text-[#102D45] flex items-center justify-center group-hover:bg-[#00A9B5] group-hover:text-white transition-colors">
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="finder-city"
                  className="flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-wide text-[#102D45]/75 mb-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#00A9B5]" />
                  <span>Şehir</span>
                </label>
                <div className="relative group">
                  <select
                    id="finder-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full appearance-none bg-white/95 border border-[#102D45]/12 rounded-2xl px-4 py-3.5 pr-11 text-[14.5px] text-[#102D45] font-semibold shadow-2xs hover:border-[#00A9B5] focus:outline-none focus:ring-2 focus:ring-[#00A9B5]/40 cursor-pointer"
                  >
                    {TURKEY_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg bg-[#E5F5F7] text-[#102D45] flex items-center justify-center group-hover:bg-[#00A9B5] group-hover:text-white transition-colors">
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-3 lg:border-l lg:border-[#00A9B5]/20 lg:pl-5 flex flex-col gap-2.5">
                <div className="flex items-center justify-center gap-2 bg-white/90 border border-[#00A9B5]/20 rounded-xl px-3 py-2 text-[12px] font-medium text-[#102D45]">
                  <span className="w-2 h-2 rounded-full bg-[#00A9B5] shrink-0" />
                  <span className="truncate">{summaryText}</span>
                </div>
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FFDD00] to-[#FFE84D] text-[#102D45] font-bold text-[15px] shadow-[0_8px_22px_rgba(255,221,0,0.4)] hover:-translate-y-0.5 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Teklif İste</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
