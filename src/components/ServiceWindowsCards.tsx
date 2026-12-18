'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SERVICES_META, ServiceSlug } from '@/data/initialData';

const SERVICE_ORDER: ServiceSlug[] = ['kuvet-boyama', 'mastik-uygulama', 'mermer-silim-cila'];

export function ServiceWindowsCards() {
  return (
    <section aria-label="Hizmet pencereleri" className="pb-14 lg:pb-20 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_ORDER.map((slug) => {
            const srv = SERVICES_META[slug];
            return (
              <Link
                key={slug}
                href={`/hizmetler/${slug}`}
                className="group relative block h-[240px] sm:h-[275px] lg:h-[310px] rounded-[18px] overflow-hidden shadow-[0_12px_34px_rgba(16,45,69,0.1)] ring-1 ring-[#102D45]/8 hover:ring-[#00A9B5]/60 hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-108"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,45,69,0.04) 24%, rgba(16,45,69,0.65) 68%, rgba(10,30,48,0.96) 100%)',
                  }}
                />

                {srv.isConcept && (
                  <span className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full bg-white/88 backdrop-blur-xs text-[#102D45] text-[11px] font-medium">
                    Konsept görsel
                  </span>
                )}

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
                  <div>
                    <span className="inline-block text-[11px] font-semibold tracking-wide text-[#FFDD00] mb-1">
                      {srv.badge}
                    </span>
                    <h3 className="font-serif font-bold text-[23px] lg:text-[26px] leading-tight">
                      {srv.shortTitle}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-[#FFDD00] group-hover:text-[#102D45] group-hover:border-[#FFDD00] transition-all">
                    <ChevronRight className="w-5 h-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
