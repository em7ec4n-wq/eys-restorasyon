'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export function HeroSlider() {
  const { data } = useSiteStore();
  const slides = data.heroSlides.filter((s) => s.status === 'published');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const current = slides[safeIndex];

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [autoPlay, slides.length]);

  const handleManualChange = useCallback(
    (nextIndex: number) => {
      setAutoPlay(false);
      if (slides.length === 0) return;
      setActiveIndex((nextIndex + slides.length) % slides.length);
    },
    [slides.length]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      setAutoPlay(false);
      handleManualChange(diff > 0 ? safeIndex + 1 : safeIndex - 1);
    }
    touchStartX.current = null;
  };

  if (!current) return null;

  return (
    <section
      aria-label="EYS Restorasyon öne çıkan hizmetler"
      className="relative w-full bg-[#102D45] overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* DESKTOP HERO */}
      <div className="hidden lg:block relative w-full h-[640px] xl:h-[670px]">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== safeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === safeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(16,45,69,0.96) 0%, rgba(16,45,69,0.88) 36%, rgba(16,45,69,0.42) 58%, rgba(16,45,69,0.06) 80%, rgba(16,45,69,0) 100%)',
              }}
            />

            <div className="relative z-10 mx-auto max-w-[1280px] h-full px-10 flex flex-col justify-center">
              <div className="max-w-[610px]">
                <span className="inline-block mb-4 px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-[#FFDD00] text-xs font-semibold tracking-wide uppercase backdrop-blur-xs">
                  EYS Restorasyon • Antalya &amp; Türkiye Geneli
                </span>
                <h1 className="font-serif font-bold text-[52px] xl:text-[62px] leading-[1.08] tracking-[-0.01em]">
                  <span className="block text-white">{slide.titleLine1}</span>
                  <span className="block text-[#FFDD00] mt-1">{slide.titleLine2}</span>
                </h1>
                <p className="mt-5 text-[18px] xl:text-[20px] text-white/90 leading-relaxed max-w-[490px]">
                  {slide.subtitle}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link
                    href="/teklif-al"
                    onClick={() => setAutoPlay(false)}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FFDD00] text-[#102D45] font-semibold text-[16px] shadow-[0_6px_20px_rgba(255,221,0,0.28)] hover:bg-[#F2D000] transition-all"
                  >
                    <span>Ücretsiz Teklif Al</span>
                    <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                  </Link>
                  <Link
                    href={slide.ctaHref}
                    onClick={() => setAutoPlay(false)}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/70 bg-[#102D45]/45 text-white font-medium text-[16px] backdrop-blur-xs hover:bg-white/15 transition-all"
                  >
                    <span>Hizmeti İncele</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {slide.isConcept && (
              <span className="absolute bottom-6 right-8 z-20 px-3.5 py-1 rounded-full bg-white/85 backdrop-blur-xs text-[#102D45] text-xs font-medium shadow-sm">
                Konsept görsel
              </span>
            )}
          </div>
        ))}

        {slides.length > 1 && (
          <div className="absolute bottom-8 left-0 right-0 z-20 pointer-events-none">
            <div className="mx-auto max-w-[1280px] px-10 flex items-center justify-between">
              <div className="flex items-center gap-2.5 pointer-events-auto" role="tablist" aria-label="Slayt seçimi">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIndex}
                    aria-label={`Slayt ${idx + 1}: ${s.titleLine1}`}
                    onClick={() => handleManualChange(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === safeIndex ? 'w-7 bg-[#FFDD00]' : 'w-2.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 mr-36 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => handleManualChange(safeIndex - 1)}
                  aria-label="Önceki slayt"
                  className="w-9 h-9 rounded-full bg-[#102D45]/70 border border-white/30 text-white flex items-center justify-center hover:bg-[#102D45] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleManualChange(safeIndex + 1)}
                  aria-label="Sonraki slayt"
                  className="w-9 h-9 rounded-full bg-[#102D45]/70 border border-white/30 text-white flex items-center justify-center hover:bg-[#102D45] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE / TABLET HERO */}
      <div className="lg:hidden flex flex-col">
        <div className="relative w-full h-[230px] sm:h-[320px] bg-[#102D45] overflow-hidden">
          <img
            src={current.image}
            alt={current.imageAlt}
            className="w-full h-full object-cover object-center"
          />
          {current.isConcept && (
            <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-white/85 text-[#102D45] text-[11px] font-medium">
              Konsept görsel
            </span>
          )}
        </div>

        <div className="bg-[#102D45] px-5 pt-6 pb-7">
          <h1 className="font-serif font-bold text-[32px] sm:text-[40px] leading-[1.12]">
            <span className="block text-white">{current.titleLine1}</span>
            <span className="block text-[#FFDD00] mt-0.5">{current.titleLine2}</span>
          </h1>
          <p className="mt-3 text-[15px] text-white/85 leading-relaxed">{current.subtitle}</p>

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/teklif-al"
              onClick={() => setAutoPlay(false)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 px-6 rounded-full bg-[#FFDD00] text-[#102D45] font-semibold text-[15px]"
            >
              <span>Ücretsiz Teklif Al</span>
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
            <Link
              href={current.ctaHref}
              onClick={() => setAutoPlay(false)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 px-6 rounded-full border border-white/55 text-white font-medium text-[15px]"
            >
              <span>Hizmeti İncele</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {slides.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2.5">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slayt ${idx + 1}`}
                  onClick={() => handleManualChange(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === safeIndex ? 'w-6 bg-[#FFDD00]' : 'w-2 bg-white/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
