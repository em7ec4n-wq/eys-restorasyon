'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export function FaqSection() {
  const { data } = useSiteStore();
  const [openId, setOpenId] = useState<string | null>(data.faqs[0]?.id ?? null);

  return (
    <section className="py-14 lg:py-20 bg-[#F7FBFD] border-t border-[#102D45]/6">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif font-bold text-[28px] sm:text-[34px] lg:text-[40px] text-[#102D45] leading-tight">
            Sık Sorulan Sorular
          </h2>
          <div className="mt-3 mx-auto w-16 h-[3.5px] rounded-full bg-[#FFDD00]" />
          <p className="mt-4 text-[15px] text-[#102D45]/75">
            Küvet boyama, mastik uygulaması ve mermer silim cila süreçleri hakkında merak edilenler.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {data.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-[16px] border border-[#102D45]/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-semibold text-[15px] sm:text-[16px] text-[#102D45]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#00A9B5] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-[14.5px] text-[#102D45]/75 leading-relaxed border-t border-[#102D45]/6">
                    <p className="pt-4">{faq.answer}</p>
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
