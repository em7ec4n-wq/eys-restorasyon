'use client';

import React, { useState } from 'react';
import { X, Maximize2, Camera } from 'lucide-react';
import { REAL_GALLERY, RealGalleryPhoto } from '@/data/initialData';

const TABS = [
  'Tümü',
  'Küvet & Jakuzi',
  'Mastik Uygulama',
  'Mermer Silim & Cila',
  'Kompozit Panel Boyama',
] as const;

export function RealPhotoGallery() {
  const [selectedTab, setSelectedTab] = useState<(typeof TABS)[number]>('Tümü');
  const [lightbox, setLightbox] = useState<RealGalleryPhoto | null>(null);

  const items =
    selectedTab === 'Tümü'
      ? REAL_GALLERY
      : REAL_GALLERY.filter((p) => p.category === selectedTab);

  return (
    <section className="py-16 lg:py-24 bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#161514]/12">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#B88B4A]">
              <Camera className="w-3.5 h-3.5" />
              <span>%100 Gerçek İşlerimiz</span>
            </span>
            <h2 className="mt-2 font-serif font-semibold text-[34px] sm:text-[44px] text-[#161514] leading-tight">
              Sahadan Uygulama Galerisi.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const active = selectedTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedTab(tab)}
                  className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#161514] text-[#D4B07A]'
                      : 'bg-white border border-[#161514]/12 text-[#57534E] hover:border-[#B88B4A] hover:text-[#161514]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightbox(photo)}
              className="group relative aspect-[4/3] rounded-sm overflow-hidden bg-[#161514] border border-[#161514]/10 text-left cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161514]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#161514]/70 text-[#D4B07A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <div className="absolute bottom-2.5 left-3 right-3">
                <span className="block text-[9.5px] uppercase tracking-wider text-[#D4B07A] font-semibold">
                  {photo.category}
                </span>
                <span className="block text-xs font-medium text-white line-clamp-1">
                  {photo.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xs flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Kapat"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-full rounded-sm object-contain shadow-2xl"
          />
          <p className="mt-3 text-sm text-[#D4B07A] font-semibold">{lightbox.title}</p>
        </div>
      )}
    </section>
  );
}
