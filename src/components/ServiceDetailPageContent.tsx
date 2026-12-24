'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ChevronRight, MessageCircle, Phone, Play, X } from 'lucide-react';
import { SERVICES_META, ServiceSlug } from '@/data/initialData';
import { useSiteStore } from '@/lib/store';
import { PageHeader } from './PageHeader';
import { QuoteBanner } from './QuoteBanner';

const ALL_SLUGS: ServiceSlug[] = [
  'kuvet-boyama',
  'mastik-uygulama',
  'mermer-silim-cila',
  'kompozit-panel-boyama',
];

export function ServiceDetailPageContent({ slug }: { slug: ServiceSlug }) {
  const service = SERVICES_META[slug];
  const { data, buildWhatsAppUrl } = useSiteStore();
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const telHref = `tel:+${data.settings.whatsappNumber.replace(/\D/g, '')}`;

  const whatsappMsg = `Merhaba EYS Restorasyon, "${service.title}" hizmetiniz hakkında keşif ve fiyat bilgisi alabilir miyim?`;

  return (
    <>
      <PageHeader
        title={service.title}
        subtitle={service.description}
        breadcrumbs={[{ label: 'Hizmetler', href: '/hizmetler/kuvet-boyama' }, { label: service.shortTitle }]}
      />

      <section className="py-12 lg:py-16 bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          {/* 3 Service Window Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            {ALL_SLUGS.map((s) => {
              const item = SERVICES_META[s];
              const active = s === slug;
              return (
                <Link
                  key={s}
                  href={`/hizmetler/${s}`}
                  className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-[#161514] text-[#D4B07A]'
                      : 'bg-white border border-[#161514]/15 text-[#57534E] hover:border-[#B88B4A] hover:text-[#161514]'
                  }`}
                >
                  {item.number}. {item.shortTitle}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B88B4A]">
                {service.badge}
              </span>
              <h2 className="font-serif font-semibold text-[30px] sm:text-[40px] text-[#161514] leading-tight">
                {service.tagline}
              </h2>
              <div className="w-14 h-[2px] bg-[#B88B4A]" />
              <p className="text-[15.5px] text-[#57534E] leading-relaxed">{service.longDescription}</p>

              <ul className="space-y-3 pt-2">
                {service.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#161514]">
                    <Check className="w-5 h-5 text-[#B88B4A] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp&apos;tan Fiyat Al</span>
                </a>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#161514] text-[#D4B07A] font-semibold text-sm hover:bg-[#B88B4A] hover:text-[#161514] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{data.settings.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Real Video + Application Areas */}
            <div className="lg:col-span-6 space-y-5">
              {service.video && (
                <div className="relative rounded-sm overflow-hidden aspect-[16/10] bg-[#161514] border border-[#161514]/15 shadow-md">
                  {playVideo ? (
                    <video
                      src={service.video.src}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayVideo(true)}
                      className="group relative w-full h-full cursor-pointer"
                    >
                      <img
                        src={service.video.poster}
                        alt={service.video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2">
                        <span className="w-16 h-16 rounded-full bg-[#B88B4A] text-[#161514] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-widest text-white">
                          {service.video.title}
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              )}

              <div className="bg-white rounded-sm border border-[#161514]/12 p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B88B4A] mb-3">
                  Başlıca Uygulama Alanları
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.applications.map((app) => (
                    <div
                      key={app}
                      className="flex items-center gap-2 bg-[#FAF8F4] px-3.5 py-2.5 border border-[#161514]/8 text-sm font-medium text-[#161514]"
                    >
                      <ChevronRight className="w-4 h-4 text-[#B88B4A] shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Real Photos Gallery for this specific service */}
          <div className="mt-16">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B88B4A]">
              Gerçek Saha Fotoğrafları
            </span>
            <h2 className="mt-1 font-serif font-semibold text-3xl text-[#161514]">
              {service.shortTitle} Uygulama Örnekleri
            </h2>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
              {service.gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setLightboxImg(img)}
                  className="aspect-[4/3] rounded-sm overflow-hidden bg-[#161514] border border-[#161514]/10 cursor-pointer group"
                >
                  <img
                    src={img}
                    alt={`${service.shortTitle} gerçek fotoğraf ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="mt-16">
            <h2 className="font-serif font-semibold text-3xl text-[#161514]">Uygulama Aşamalarımız</h2>
            <div className="mt-3 w-14 h-[2px] bg-[#B88B4A]" />
            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.processSteps.map((st, idx) => (
                <div
                  key={st.title}
                  className="bg-white rounded-sm border border-[#161514]/12 p-5 space-y-2.5"
                >
                  <span className="font-serif font-bold text-2xl text-[#B88B4A]">0{idx + 1}</span>
                  <h3 className="font-sans font-bold text-base text-[#161514]">{st.title}</h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImg}
            alt={service.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-sm object-contain"
          />
        </div>
      )}

      <QuoteBanner />
    </>
  );
}
