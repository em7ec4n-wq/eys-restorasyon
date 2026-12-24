'use client';

import React from 'react';
import { Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { QuoteForm } from '@/components/QuoteForm';
import { useSiteStore } from '@/lib/store';

export default function TeklifAlPage() {
  const { data, buildWhatsAppUrl } = useSiteStore();
  const { settings } = data;
  const telHref = `tel:+${settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <>
      <PageHeader
        title="Ücretsiz Keşif ve Teklif Alın"
        subtitle="Küvet boyama, mastik uygulaması veya mermer silim cila talebinizi paylaşın; en kısa sürede dönüş yapalım."
        breadcrumbs={[{ label: 'Teklif Al' }]}
      />
      <section className="py-12 lg:py-16 bg-[#FAF8F4]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <QuoteForm />
            </div>
            <aside className="lg:col-span-4 bg-[#161514] text-[#FAF8F4] rounded-sm border border-[#B88B4A]/30 p-6 sm:p-7 space-y-5">
              <h2 className="font-serif font-bold text-2xl">Hızlı İletişim</h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Küvetinizin veya mermer zemininizin fotoğrafını WhatsApp&apos;tan göndererek aynı
                gün ön fiyat bilgisi alabilirsiniz.
              </p>
              <ul className="space-y-3 text-sm text-white/85">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#FFDD00] shrink-0 mt-1" />
                  <a href={telHref} className="hover:text-[#FFDD00] font-semibold">
                    {settings.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FFDD00] shrink-0 mt-1" />
                  <a href={`mailto:${settings.email}`} className="hover:text-[#FFDD00]">
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FFDD00] shrink-0 mt-1" />
                  <span>{settings.workingHours}</span>
                </li>
              </ul>
              <a
                href={buildWhatsAppUrl('Merhaba EYS Restorasyon, fiyat ve keşif bilgisi almak istiyorum.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ile İletişime Geç</span>
              </a>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
