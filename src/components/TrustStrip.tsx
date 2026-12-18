'use client';

import React from 'react';
import { Sparkles, ShieldCheck, Droplets, Gem } from 'lucide-react';

const HIGHLIGHTS = [
  {
    Icon: Sparkles,
    title: 'Kırmadan, Dökmeden',
    subtitle: 'Fayanslara zarar vermeden yerinde küvet yenileme',
  },
  {
    Icon: ShieldCheck,
    title: 'Püskürtmeli Boya Sistemi',
    subtitle: 'Porselen parlaklığında pürüzsüz ve dayanıklı kaplama',
  },
  {
    Icon: Droplets,
    title: 'Antibakteriyel Mastik',
    subtitle: 'Küflenmeye ve su sızıntısına karşı tam yalıtım',
  },
  {
    Icon: Gem,
    title: 'Mermer Silim & Cila',
    subtitle: 'Elmas silim ve kristalize cila ile ayna parlaklığı',
  },
];

export function TrustStrip() {
  return (
    <section className="relative bg-gradient-to-r from-[#0C2438] via-[#102D45] to-[#0E364D] border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-6 lg:py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {HIGHLIGHTS.map(({ Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex items-center gap-3.5 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3.5 backdrop-blur-xs hover:bg-white/[0.1] transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00A9B5]/30 to-[#00A9B5]/10 border border-[#00A9B5]/35 flex items-center justify-center text-[#FFDD00] shrink-0">
                <Icon className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-[14px] text-white leading-snug">{title}</p>
                <p className="text-[12px] text-white/70 mt-0.5 leading-snug">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
