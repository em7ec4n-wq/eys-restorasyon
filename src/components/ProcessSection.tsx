'use client';

import React from 'react';
import { Camera, CalendarCheck, Paintbrush, Sparkles, ChevronRight } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Fotoğraf & Keşif',
    description: 'WhatsApp’tan yüzeyin fotoğrafını gönderin veya yerinde keşif planlayalım.',
    Icon: Camera,
  },
  {
    number: '02',
    title: 'Planlama & Maskeleme',
    description: 'Çevre yüzeyler özenle korunur; tozsuz ve temiz çalışma ortamı hazırlanır.',
    Icon: CalendarCheck,
  },
  {
    number: '03',
    title: 'Profesyonel Uygulama',
    description: 'Küvet boyama, antibakteriyel mastik veya elmas mermer silim cila uygulanır.',
    Icon: Paintbrush,
  },
  {
    number: '04',
    title: 'Kontrol & Teslimat',
    description: 'Parlaklık ve sızdırmazlık kontrolleri tamamlanıp tertemiz teslim edilir.',
    Icon: Sparkles,
  },
];

export function ProcessSection() {
  return (
    <section className="py-16 lg:py-22 bg-gradient-to-b from-white via-[#F5FBFD] to-white border-t border-[#102D45]/6">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E5F5F7] text-[#00A9B5] text-xs font-semibold tracking-wide uppercase">
            Adım Adım Çalışma Sistemimiz
          </span>
          <h2 className="mt-3 font-serif font-bold text-[28px] sm:text-[36px] lg:text-[42px] text-[#102D45] leading-tight">
            Sürecimiz
          </h2>
          <div className="mt-3 w-16 h-[3.5px] rounded-full bg-[#FFDD00]" />
        </div>

        <div className="hidden lg:grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-3 mt-12">
          {STEPS.map((step, index) => {
            const Icon = step.Icon;
            return (
              <React.Fragment key={step.title}>
                <div className="group relative bg-white rounded-[18px] border border-[#102D45]/10 p-6 flex flex-col items-center text-center shadow-[0_8px_24px_rgba(16,45,69,0.05)] hover:border-[#00A9B5]/50 hover:-translate-y-1 transition-all">
                  <span className="absolute top-3.5 right-4 text-xs font-bold text-[#00A9B5]/65">
                    {step.number}
                  </span>
                  <div className="w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-[#E5F5F7] to-[#D2EFF3] flex items-center justify-center text-[#102D45] group-hover:from-[#00A9B5] group-hover:to-[#008E98] group-hover:text-white transition-all">
                    <Icon className="w-8 h-8 stroke-[1.75]" />
                  </div>
                  <h3 className="mt-5 font-sans font-bold text-[18px] text-[#102D45]">{step.title}</h3>
                  <p className="mt-2 text-[14px] text-[#102D45]/75 leading-relaxed">{step.description}</p>
                </div>
                {index < STEPS.length - 1 && (
                  <div className="text-[#00A9B5]/70 flex items-center justify-center" aria-hidden="true">
                    <ChevronRight className="w-6 h-6 stroke-[2]" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="lg:hidden mt-7 divide-y divide-[#102D45]/10 border border-[#102D45]/10 rounded-[16px] overflow-hidden bg-white">
          {STEPS.map((step) => {
            const Icon = step.Icon;
            return (
              <div key={step.title} className="flex items-start gap-4 p-4">
                <div className="w-12 h-12 rounded-xl bg-[#E5F5F7] flex items-center justify-center text-[#102D45] shrink-0">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans font-bold text-[15.5px] text-[#102D45]">
                    {step.number}. {step.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#102D45]/75 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
