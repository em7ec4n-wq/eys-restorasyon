'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Phone, Mail, MapPin, ShieldCheck, Instagram, Facebook } from 'lucide-react';
import { useSiteStore } from '@/lib/store';
import { EysLogo } from './Header';

export function Footer() {
  const { data } = useSiteStore();
  const { settings } = data;
  const telHref = `tel:+${settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <footer className="bg-[#0B2133] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="inline-block bg-white rounded-xl px-3.5 py-2.5">
              <EysLogo compact />
            </div>
            <p className="text-xs text-white/80 leading-relaxed">{settings.companyLegalName}</p>
            <p className="text-sm text-white/75 leading-relaxed">
              Kırmadan, dökmeden yerinde küvet boyama, antibakteriyel mastik uygulaması ve
              profesyonel mermer silim &amp; cila hizmetleri.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#00A9B5] text-white text-xs font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{settings.instagramHandle}</span>
              </a>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#00A9B5] text-white text-xs font-semibold transition-colors"
              >
                <Facebook className="w-4 h-4" />
                <span>{settings.facebookName}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Hizmet Pencereleri</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { label: 'Küvet Boyama & Yenileme', href: '/hizmetler/kuvet-boyama' },
                { label: 'Mastik Uygulama', href: '/hizmetler/mastik-uygulama' },
                { label: 'Mermer Silim & Cila', href: '/hizmetler/mermer-silim-cila' },
                { label: 'Öncesi ve Sonrası', href: '/oncesi-sonrasi' },
                { label: 'Hakkımızda', href: '/hakkimizda' },
                { label: 'Teklif Al', href: '/teklif-al' },
                { label: 'İletişim', href: '/iletisim' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 hover:text-[#FFDD00] transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#00A9B5]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Kurumsal &amp; Yasal</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="https://ikincielaquapark.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFDD00] transition-colors"
                >
                  EYS Aquapark (İkinci El Kaydırak)
                </a>
              </li>
              <li className="pt-2 border-t border-white/10">
                <Link href="/yasal-bilgilendirme" className="hover:text-[#FFDD00] transition-colors">
                  Yasal Bilgilendirme
                </Link>
              </li>
              <li>
                <Link href="/kvkk" className="hover:text-[#FFDD00] transition-colors">
                  KVKK Aydınlatma Metni
                </Link>
              </li>
              <li>
                <Link href="/gizlilik-politikasi" className="hover:text-[#FFDD00] transition-colors">
                  Gizlilik Politikası
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">İletişim</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FFDD00] shrink-0 mt-0.5" />
                <a href={telHref} className="hover:text-[#FFDD00] transition-colors font-medium">
                  {settings.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#FFDD00] shrink-0 mt-0.5" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#FFDD00] transition-colors">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFDD00] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-white/55 hover:text-[#00A9B5] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Yönetim Paneli</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {settings.brandName} — {settings.companyLegalName}
          </p>
          <p>{settings.address}</p>
        </div>
      </div>
    </footer>
  );
}
