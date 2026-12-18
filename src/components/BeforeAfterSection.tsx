'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function BeforeAfterSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white via-[#F4FBFD] to-white border-t border-[#102D45]/6">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E5F5F7] text-[#00A9B5] text-xs font-semibold tracking-wide uppercase">
              Öncesi &amp; Sonrası
            </span>
            <h2 className="font-serif font-bold text-[30px] sm:text-[36px] lg:text-[42px] text-[#102D45] leading-[1.12]">
              Kırmadan,
              <br className="hidden lg:block" /> yeniden parlak.
            </h2>
            <div className="w-14 h-[3.5px] rounded-full bg-[#FFDD00]" />
            <p className="text-[15px] lg:text-[16px] text-[#102D45]/80 leading-relaxed">
              Sararmış, paslanmış veya matlaşmış küvetlerinizi banyonuzu kırmadan ve fayanslara
              zarar vermeden püskürtmeli boya teknolojimizle ilk günkü parlaklığına kavuşturuyoruz.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {['1. Kimyasal Temizlik', '2. Çizik & Dolgu', '3. Püskürtmeli Boya', '4. Mastik & Kontrol'].map(
                (stage) => (
                  <div
                    key={stage}
                    className="rounded-xl bg-[#E5F5F7]/75 border border-[#00A9B5]/15 px-3 py-2 text-xs font-semibold text-[#102D45]"
                  >
                    {stage}
                  </div>
                )
              )}
            </div>
            <div className="pt-2">
              <Link
                href="/oncesi-sonrasi"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A9B5] hover:text-[#102D45] transition-colors"
              >
                <span>Öncesi &amp; Sonrası sayfasını incele</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative rounded-[18px] overflow-hidden shadow-[0_16px_42px_rgba(16,45,69,0.14)] bg-[#102D45] aspect-[16/9]">
              <img
                src="/images/kuvet-oncesi-sonrasi.webp"
                alt="Küvet boyama öncesi ve sonrası karşılaştırma konsept görseli"
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/88 text-[#102D45] text-xs font-medium shadow-xs">
                Konsept görsel
              </span>
              <span className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-white/95 text-[#102D45] text-xs font-bold shadow-sm">
                Öncesi
              </span>
              <span className="absolute bottom-4 right-4 px-4 py-1.5 rounded-full bg-[#FFDD00] text-[#102D45] text-xs font-bold shadow-sm">
                Sonrası
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
