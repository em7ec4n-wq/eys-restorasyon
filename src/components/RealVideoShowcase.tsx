'use client';

import React, { useState } from 'react';
import { Play, X, Film } from 'lucide-react';
import { REAL_VIDEOS, RealVideoItem } from '@/data/initialData';

export function RealVideoShowcase() {
  const [activeVideo, setActiveVideo] = useState<RealVideoItem | null>(null);

  return (
    <section className="py-16 lg:py-24 bg-[#161514] text-[#FAF8F4]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] uppercase text-[#D4B07A]">
              <Film className="w-3.5 h-3.5" />
              <span>Gerçek Saha Videoları</span>
            </span>
            <h2 className="mt-2 font-serif font-semibold text-[34px] sm:text-[44px] text-[#FAF8F4] leading-tight">
              İşçiliğimizi Canlı İzleyin.
            </h2>
          </div>
          <p className="text-[14.5px] text-[#FAF8F4]/70 max-w-md leading-relaxed">
            Yapay görsel değil; Antalya ve Türkiye genelindeki otel, villa ve konutlarda
            gerçekleştirdiğimiz uygulamalardan doğrudan çekilen gerçek videolar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REAL_VIDEOS.map((vid) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => setActiveVideo(vid)}
              className="group text-left bg-[#23211E] border border-white/10 rounded-sm overflow-hidden hover:border-[#D4B07A]/70 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  src={vid.poster}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#161514]/85 border border-[#D4B07A]/35 text-[#D4B07A] text-[10.5px] font-semibold uppercase tracking-wider">
                  {vid.category}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#B88B4A]/95 text-[#161514] flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-[#D4B07A] transition-all">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-serif font-semibold text-xl text-[#FAF8F4] group-hover:text-[#D4B07A] transition-colors">
                  {vid.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13.5px] text-[#FAF8F4]/68 leading-relaxed">
                  {vid.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xs flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label="Videoyu kapat"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full flex flex-col items-center gap-3"
          >
            <video
              src={activeVideo.src}
              controls
              autoPlay
              playsInline
              className="max-h-[78vh] max-w-full rounded-sm bg-black shadow-2xl"
            />
            <div className="text-center">
              <span className="text-xs uppercase tracking-widest text-[#D4B07A] font-semibold">
                {activeVideo.category}
              </span>
              <p className="font-serif text-xl text-white mt-0.5">{activeVideo.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
