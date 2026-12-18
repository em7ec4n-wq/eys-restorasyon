'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, MessageCircle, Phone } from 'lucide-react';
import { SERVICES_META, ServiceSlug } from '@/data/initialData';
import { useSiteStore } from '@/lib/store';
import { PageHeader } from './PageHeader';
import { QuoteBanner } from './QuoteBanner';

const ALL_SLUGS: ServiceSlug[] = ['kuvet-boyama', 'mastik-uygulama', 'mermer-silim-cila'];

export function ServiceDetailPageContent({ slug }: { slug: ServiceSlug }) {
  const service = SERVICES_META[slug];
  const { data, buildWhatsAppUrl } = useSiteStore();
  const telHref = `tel:+${data.settings.whatsappNumber.replace(/\D/g, '')}`;

  const whatsappMsg = `Merhaba EYS Restorasyon, "${service.title}" hizmetiniz hakkında keşif ve fiyat bilgisi alabilir miyim?`;

  return (
    <>
      <PageHeader
        title={service.title}
        subtitle={service.description}
        breadcrumbs={[{ label: 'Hizmetler', href: '/hizmetler/kuvet-boyama' }, { label: service.shortTitle }]}
      />

      <section className="py-10 lg:py-16 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          {/* Quick Window Switcher Tabs between Küvet Boyama / Mastik Uygulama / Mermer Silim & Cila */}
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            {ALL_SLUGS.map((s) => {
              const item = SERVICES_META[s];
              const active = s === slug;
              return (
                <Link
                  key={s}
                  href={`/hizmetler/${s}`}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#102D45] text-white shadow-sm'
                      : 'bg-[#E5F5F7] text-[#102D45] hover:bg-[#00A9B5]/20'
                  }`}
                >
                  {item.shortTitle}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E5F5F7] text-[#00A9B5] text-xs font-semibold">
                {service.badge}
              </span>
              <h2 className="font-serif font-bold text-[28px] sm:text-[36px] text-[#102D45] leading-tight">
                {service.tagline}
              </h2>
              <div className="w-14 h-[3.5px] rounded-full bg-[#FFDD00]" />
              <p className="text-[15.5px] text-[#102D45]/80 leading-relaxed">{service.longDescription}</p>

              <ul className="space-y-3 pt-2">
                {service.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#102D45]">
                    <CheckCircle2 className="w-5 h-5 text-[#00A9B5] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp&apos;tan Fiyat Al</span>
                </a>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFDD00] text-[#102D45] font-semibold text-sm hover:bg-[#F2D000] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{data.settings.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="relative rounded-[18px] overflow-hidden aspect-[16/10] shadow-[0_14px_38px_rgba(16,45,69,0.12)] bg-[#102D45]">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                {service.isConcept && (
                  <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-white/90 text-[#102D45] text-xs font-medium">
                    Konsept görsel
                  </span>
                )}
              </div>

              <div className="bg-[#F7FBFD] rounded-[16px] border border-[#00A9B5]/20 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00A9B5] mb-3">
                  Başlıca Uygulama Alanları
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {service.applications.map((app) => (
                    <div
                      key={app}
                      className="flex items-center gap-2 bg-white rounded-xl px-3.5 py-2.5 border border-[#102D45]/8 text-sm font-medium text-[#102D45]"
                    >
                      <ChevronRight className="w-4 h-4 text-[#00A9B5] shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Step Process for this Service */}
          <div className="mt-16">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#102D45]">
              Uygulama Aşamalarımız
            </h2>
            <div className="mt-3 w-14 h-[3.5px] rounded-full bg-[#FFDD00]" />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.processSteps.map((st, idx) => (
                <div
                  key={st.title}
                  className="bg-[#F7FBFD] rounded-[16px] border border-[#00A9B5]/18 p-5 space-y-2.5"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E5F5F7] text-[#00A9B5] font-bold text-sm">
                    0{idx + 1}
                  </span>
                  <h3 className="font-sans font-bold text-base text-[#102D45]">{st.title}</h3>
                  <p className="text-sm text-[#102D45]/75 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuoteBanner />
    </>
  );
}
