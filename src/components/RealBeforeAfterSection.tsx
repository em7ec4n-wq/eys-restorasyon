'use client';

import React, { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EXTRA_COMPARISONS = [
  {
    src: '/media/photos/mermer-zemin-oncesi-sonrasi-1.jpg',
    label: 'Mermer Zemin Silim & Cila',
  },
  {
    src: '/media/photos/mermer-tezgah-oncesi-sonrasi.jpg',
    label: 'Mermer Tezgah Ayna Parlatma',
  },
  {
    src: '/media/photos/mastik-oncesi-sonrasi-1.jpg',
    label: 'Banyo Kenar Mastiği Yenileme',
  },
  {
    src: '/media/photos/mastik-oncesi-sonrasi-2.jpg',
    label: 'Köşe Derz & Silikon Yenileme',
  },
];

export function RealBeforeAfterSection() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(5, Math.min(95, pct)));
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-[#F2ECE4]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B88B4A]">
              Gerçek Öncesi &amp; Sonrası
            </span>
            <h2 className="font-serif font-semibold text-[34px] sm:text-[44px] text-[#161514] leading-[1.08]">
              Aynı Küvet, <span className="italic text-[#8C6A38]">Aynı Açı,</span> Gerçek Fark.
            </h2>
            <div className="w-14 h-[2px] bg-[#B88B4A]" />
            <p className="text-[15px] text-[#57534E] leading-relaxed">
              Otel balkonundaki sararmış ve matlaşmış gömme küvetin, kırmadan yerinde maskelenip
              püskürtmeli boya ile yenilenmeden önceki ve sonraki gerçek fotoğraflarını sürgüyü
              kaydırarak karşılaştırın.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {[
                'Aynı Gün Teslimat',
                'Sıfır Kırım & Moloz',
                'Porselen Parlaklığı',
                'Gerçek Saha Fotoğrafı',
              ].map((item) => (
                <div
                  key={item}
                  className="bg-[#FAF8F4] border border-[#161514]/10 px-3.5 py-2.5 text-xs font-semibold text-[#161514]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Draggable Slider with REAL Same-Angle Balcony Tub Photos */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-sm overflow-hidden select-none touch-none cursor-ew-resize border border-[#161514]/15 shadow-[0_18px_46px_rgba(22,21,20,0.14)] bg-[#161514]"
            >
              {/* After (Full) */}
              <img
                src="/media/photos/kuvet-sonrasi-real.jpg"
                alt="Küvet boyama sonrası gerçek fotoğraf"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />
              {/* Before (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src="/media/photos/kuvet-oncesi-real.jpg"
                  alt="Küvet boyama öncesi gerçek fotoğraf"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white shadow-md pointer-events-none"
                style={{ left: `${position}%` }}
              />
              <button
                type="button"
                aria-label="Karşılaştırma sürgüsü"
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setPosition((p) => Math.max(5, p - 5));
                  if (e.key === 'ArrowRight') setPosition((p) => Math.min(95, p + 5));
                }}
                style={{ left: `${position}%` }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#B88B4A] text-[#161514] border-2 border-white shadow-lg flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4 -mr-1" />
                <ChevronRight className="w-4 h-4 -ml-1" />
              </button>

              <span className="absolute bottom-4 left-4 z-10 px-3.5 py-1 bg-[#161514]/85 text-white text-xs font-semibold uppercase tracking-wider pointer-events-none">
                Öncesi
              </span>
              <span className="absolute bottom-4 right-4 z-10 px-3.5 py-1 bg-[#B88B4A] text-[#161514] text-xs font-bold uppercase tracking-wider pointer-events-none">
                Sonrası
              </span>
            </div>
          </div>
        </div>

        {/* 4 Real Before/After Collage Cards for Marble & Mastic */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {EXTRA_COMPARISONS.map((item) => (
            <div
              key={item.src}
              className="bg-white border border-[#161514]/10 rounded-sm overflow-hidden shadow-xs"
            >
              <div className="aspect-[3/4] bg-[#161514] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3.5">
                <p className="text-xs font-semibold text-[#161514]">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
