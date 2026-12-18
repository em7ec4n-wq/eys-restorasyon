'use client';

import React from 'react';
import { Phone, Mail, MapPin, Clock, Building2, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { QuoteForm } from '@/components/QuoteForm';
import { useSiteStore } from '@/lib/store';

export default function IletisimPage() {
  const { data, buildWhatsAppUrl } = useSiteStore();
  const { settings } = data;
  const telHref = `tel:+${settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <>
      <PageHeader
        title="İletişim"
        subtitle="EYS Restorasyon — Küvet boyama, mastik uygulaması ve mermer silim cila için bize ulaşın."
        breadcrumbs={[{ label: 'İletişim' }]}
      />
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="bg-gradient-to-br from-[#E5F5F7] to-[#F3FAFB] border border-[#00A9B5]/20 rounded-[16px] p-6 space-y-5">
                <div>
                  <h2 className="font-serif font-bold text-2xl text-[#102D45]">Firma &amp; İletişim Bilgileri</h2>
                  <p className="text-xs font-semibold text-[#00A9B5] mt-1">{settings.brandName}</p>
                </div>

                <div className="space-y-4 text-sm text-[#102D45]">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#00A9B5] shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#102D45]/60">Ticari Unvan</p>
                      <p className="font-medium mt-0.5 leading-snug">{settings.companyLegalName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#00A9B5] shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#102D45]/60">Telefon &amp; WhatsApp</p>
                      <a href={telHref} className="font-semibold mt-0.5 inline-block hover:text-[#00A9B5]">
                        {settings.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#00A9B5] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#102D45]/60">E-posta</p>
                      <a href={`mailto:${settings.email}`} className="font-medium mt-0.5 inline-block hover:text-[#00A9B5]">
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#00A9B5] shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#102D45]/60">İş Yeri Adresi</p>
                      <p className="font-medium mt-0.5">{settings.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#00A9B5] shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#102D45]/60">Çalışma Saatleri</p>
                      <p className="font-medium mt-0.5">{settings.workingHours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-[#102D45]/10 text-xs font-semibold text-[#102D45] hover:border-[#E1306C] hover:text-[#E1306C]"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>{settings.instagramHandle}</span>
                  </a>
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white border border-[#102D45]/10 text-xs font-semibold text-[#102D45] hover:border-[#1877F2] hover:text-[#1877F2]"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>{settings.facebookName}</span>
                  </a>
                </div>

                <a
                  href={buildWhatsAppUrl('Merhaba EYS Restorasyon, bilgi almak istiyorum.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp&apos;tan Mesaj Gönder</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-serif font-bold text-2xl text-[#102D45] mb-4">Bize Yazın</h2>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
