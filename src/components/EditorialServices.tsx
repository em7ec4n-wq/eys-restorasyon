'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_META, ServiceSlug } from '@/data/initialData';

const ORDER: ServiceSlug[] = [
  'kuvet-boyama',
  'mastik-uygulama',
  'mermer-silim-cila',
  'kompozit-panel-boyama',
];

export function EditorialServices() {
  return (
    <section className="py-16 lg:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#161514]/12">
          <div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B88B4A]">
              Püskürtmeli Boya Sistemleri &amp; Restorasyon
            </span>
            <h2 className="mt-2 font-serif font-semibold text-[34px] sm:text-[44px] text-[#161514] leading-tight">
              Dört Ayrı Pencere, Tek Ustalık.
            </h2>
          </div>
          <p className="text-[15px] text-[#57534E] max-w-md leading-relaxed">
            Küvet boyama, mastik uygulaması, mermer silim cila ve kompozit panel boyama
            hizmetlerimizi gerçek saha fotoğraf ve videolarımızla inceleyin.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ORDER.map((slug) => {
            const srv = SERVICES_META[slug];
            return (
              <Link
                key={slug}
                href={`/hizmetler/${slug}`}
                className="group flex flex-col bg-white border border-[#161514]/10 rounded-sm overflow-hidden hover:border-[#B88B4A] hover:shadow-[0_18px_42px_rgba(22,21,20,0.08)] transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#161514]">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#161514]/85 text-[#D4B07A] font-serif font-bold text-sm tracking-widest">
                    {srv.number}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B88B4A]">
                    {srv.badge}
                  </span>
                  <h3 className="mt-2 font-serif font-semibold text-[26px] text-[#161514] group-hover:text-[#8C6A38] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-[#57534E] leading-relaxed flex-1">
                    {srv.description}
                  </p>
                  <div className="mt-6 pt-4 border-t border-[#161514]/10 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#161514]">
                    <span>Pencereyi Aç</span>
                    <ArrowUpRight className="w-4 h-4 text-[#B88B4A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
