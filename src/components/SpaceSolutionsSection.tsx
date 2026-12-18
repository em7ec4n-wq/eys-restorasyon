'use client';

import React from 'react';
import { Hotel, Home, Building2, Store, ArrowUpRight } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

const SPACES = [
  {
    Icon: Hotel,
    type: 'Otel / Tatil Köyü',
    title: 'Oteller & Tatil Köyleri',
    desc: 'Sezon öncesi toplu oda küvet boyama, banyo mastik yenileme ve lobi mermer silim & cila uygulamaları.',
  },
  {
    Icon: Home,
    type: 'Konut / Villa',
    title: 'Konutlar & Villalar',
    desc: 'Banyonuzu kırmadan tek günde küvet yenileme, küflenmez mastik çekimi ve villa mermer parlatma.',
  },
  {
    Icon: Building2,
    type: 'Apart / Rezidans',
    title: 'Apart & Rezidanslar',
    desc: 'Kiracı değişimlerinde hızlı küvet/duş teknesi restorasyonu ve temiz silikon-mastik yenileme.',
  },
  {
    Icon: Store,
    type: 'İş Yeri / Ticari Mekan',
    title: 'Ticari & Sosyal Alanlar',
    desc: 'Restoran, mağaza, ofis ve spa merkezleri için elmas mermer silim ve uzun ömürlü kristalize cila.',
  },
];

export function SpaceSolutionsSection() {
  const { buildWhatsAppUrl } = useSiteStore();

  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-[#0B2133] via-[#102D45] to-[#0D394E] text-white overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full bg-[#00A9B5]/18 blur-3xl" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#FFDD00] text-xs font-semibold tracking-wide uppercase">
            Mekana Özel Çözümler
          </span>
          <h2 className="mt-3 font-serif font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-tight text-white">
            Hangi mekanlar için çalışıyoruz?
          </h2>
          <div className="mt-3 w-16 h-[3.5px] rounded-full bg-[#FFDD00]" />
          <p className="mt-4 text-[15px] lg:text-[16px] text-white/80 leading-relaxed">
            Bireysel konutlardan 5 yıldızlı otellere kadar her ölçekte temiz, planlı ve garantili
            yüzey restorasyonu sunuyoruz.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SPACES.map(({ Icon, type, title, desc }) => {
            const msg = `Merhaba EYS Restorasyon, ${type} için küvet boyama / mastik / mermer silim cila hakkında bilgi almak istiyorum.`;
            return (
              <div
                key={title}
                className="group flex flex-col rounded-[18px] bg-white/[0.06] border border-white/12 p-6 backdrop-blur-xs hover:bg-white/[0.11] hover:border-[#00A9B5]/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00A9B5]/35 to-[#00A9B5]/10 border border-[#00A9B5]/40 flex items-center justify-center text-[#FFDD00]">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h3 className="mt-5 font-serif font-bold text-xl text-white">{title}</h3>
                <p className="mt-2.5 text-sm text-white/75 leading-relaxed flex-1">{desc}</p>
                <a
                  href={buildWhatsAppUrl(msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 pt-4 border-t border-white/10 inline-flex items-center justify-between text-xs font-semibold text-[#FFDD00] group-hover:text-white transition-colors"
                >
                  <span>WhatsApp&apos;tan Teklif Al</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
