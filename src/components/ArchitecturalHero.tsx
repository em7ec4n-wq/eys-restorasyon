'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play, X, Phone, MessageCircle, Check } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export function ArchitecturalHero() {
  const { data, buildWhatsAppUrl } = useSiteStore();
  const [videoOpen, setVideoOpen] = useState(false);
  const telHref = `tel:+${data.settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <section className="relative bg-[#161514] text-[#FAF8F4] overflow-hidden">
      {/* Subtle Architectural Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4B07A 1px, transparent 1px), linear-gradient(to bottom, #D4B07A 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-sm bg-[#23211E] border border-[#B88B4A]/35 text-[#D4B07A] text-[11px] font-semibold tracking-[0.16em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4B07A]" />
              <span>%100 Gerçek Saha Uygulamaları • Antalya</span>
            </div>

            <h1 className="font-serif font-semibold text-[42px] sm:text-[54px] xl:text-[64px] leading-[1.05] tracking-[-0.01em] text-[#FAF8F4]">
              Kırmadan, dökmeden{' '}
              <span className="italic text-[#D4B07A]">küvet, mastik</span> ve{' '}
              <span className="italic text-[#D4B07A]">mermer</span> restorasyonu.
            </h1>

            <p className="text-[15.5px] lg:text-[17px] text-[#FAF8F4]/78 leading-relaxed max-w-xl">
              Otel, villa ve konutlarda yıpranmış küvet ve jakuzileri yerinde püskürtmeli boya ile
              yeniliyor; banyolara antibakteriyel mastik çekiyor, mermer zeminlere elmas silim ve
              kristalize cila ile ayna parlaklığı kazandırıyoruz.
            </p>

            {/* Trust Checkpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                'Fayans Kırmadan Yenileme',
                'Bantlamalı Keskin Mastik',
                'Elmas Mermer Silim & Cila',
              ].map((pt) => (
                <div
                  key={pt}
                  className="flex items-center gap-2 text-[13px] text-[#FAF8F4]/88 bg-white/[0.04] border border-white/10 rounded-sm px-3 py-2.5"
                >
                  <Check className="w-4 h-4 text-[#D4B07A] shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  'Merhaba EYS Restorasyon, küvet boyama / mastik / mermer silim cila hakkında fiyat ve bilgi almak istiyorum.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-sm bg-[#B88B4A] text-[#161514] font-bold text-sm tracking-wide uppercase hover:bg-[#D4B07A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp&apos;tan Fotoğraf Gönder</span>
              </a>
              <a
                href={telHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-sm border border-[#FAF8F4]/25 text-[#FAF8F4] font-semibold text-sm hover:border-[#D4B07A] hover:text-[#D4B07A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4B07A]" />
                <span>{data.settings.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Real Craftsmanship Photo & Video Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
            {/* Tall Primary Real Photo: Master Craftsman Spray-Painting Freestanding Bathtub */}
            <div className="col-span-7 relative rounded-sm overflow-hidden border border-[#B88B4A]/30 min-h-[340px] sm:min-h-[440px] bg-[#23211E] group">
              <img
                src="/media/photos/kuvet-puskurtme-usta.jpg"
                alt="EYS Restorasyon ustası küvet püskürtmeli boyama uygulaması"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161514]/90 via-[#161514]/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4B07A]">
                    Gerçek Uygulama
                  </span>
                  <p className="font-serif text-lg sm:text-xl text-white font-semibold leading-snug">
                    Yerinde Püskürtmeli Küvet Boyama
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Küvet boyama videosunu oynat"
                  className="w-11 h-11 rounded-full bg-[#B88B4A] text-[#161514] flex items-center justify-center shrink-0 hover:bg-[#D4B07A] transition-colors shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </button>
              </div>
            </div>

            {/* Right Stacked 2 Real Photos: Mastic + Marble */}
            <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
              <Link
                href="/hizmetler/mastik-uygulama"
                className="relative flex-1 rounded-sm overflow-hidden border border-white/15 bg-[#23211E] group min-h-[160px]"
              >
                <img
                  src="/media/photos/mastik-lavabo-tabanca.jpg"
                  alt="Bantlamalı profesyonel mastik uygulaması"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161514]/90 via-[#161514]/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4B07A] font-semibold">
                    02 • Mastik
                  </span>
                  <p className="font-serif text-base text-white font-semibold flex items-center justify-between">
                    <span>Mastik Uygulama</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4B07A]" />
                  </p>
                </div>
              </Link>

              <Link
                href="/hizmetler/mermer-silim-cila"
                className="relative flex-1 rounded-sm overflow-hidden border border-white/15 bg-[#23211E] group min-h-[160px]"
              >
                <img
                  src="/media/videos/otel-mermer-lobi.jpg"
                  alt="Otel lobisi mermer silim ve kristalize cila"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161514]/90 via-[#161514]/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4B07A] font-semibold">
                    03 • Mermer
                  </span>
                  <p className="font-serif text-base text-white font-semibold flex items-center justify-between">
                    <span>Mermer Silim Cila</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4B07A]" />
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Real Video Lightbox Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setVideoOpen(false)}
            aria-label="Kapat"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <video
            src="/media/videos/kuvet-puskurtme.mp4"
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-lg shadow-2xl bg-black"
          />
        </div>
      )}
    </section>
  );
}
