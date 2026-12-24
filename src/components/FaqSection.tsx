'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export function FaqSection() {
  const { data } = useSiteStore();
  const [openId, setOpenId] = useState<string | null>(data.faqs[0]?.id ?? null);

  return (
    <section className="py-16 lg:py-24 bg-white border-t border-[#161514]/10">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B88B4A]">
            Merak Edilenler
          </span>
          <h2 className="mt-2 font-serif font-semibold text-[34px] sm:text-[42px] text-[#161514] leading-tight">
            Sık Sorulan Sorular
          </h2>
          <div className="mt-3 mx-auto w-14 h-[2px] bg-[#B88B4A]" />
        </div>

        <div className="mt-10 divide-y divide-[#161514]/12 border-y border-[#161514]/12">
          {data.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif font-semibold text-xl text-[#161514]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B88B4A] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 text-[14.5px] text-[#57534E] leading-relaxed">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
