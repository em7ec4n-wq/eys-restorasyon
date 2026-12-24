'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, ShieldCheck, Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import { useSiteStore } from '@/lib/store';
import { EysLogo } from './Header';

export function Footer() {
  const { data } = useSiteStore();
  const { settings } = data;
  const telHref = `tel:+${settings.whatsappNumber.replace(/\D/g, '')}`;

  return (
    <footer className="bg-[#161514] text-[#FAF8F4] border-t border-[#B88B4A]/20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <EysLogo light />
            <p className="text-xs text-[#FAF8F4]/75 leading-relaxed pt-1">{settings.companyLegalName}</p>
            <p className="text-sm text-[#FAF8F4]/65 leading-relaxed">
              Kırmadan dökmeden yerinde küvet boyama, antibakteriyel mastik uygulaması ve elmas
              mermer silim &amp; cila hizmetleri.
            </p>
            <div className="pt-1 flex flex-wrap gap-2">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-white/8 hover:bg-[#B88B4A] text-white text-xs font-medium transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{settings.instagramHandle}</span>
              </a>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-white/8 hover:bg-[#B88B4A] text-white text-xs font-medium transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>{settings.facebookName}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-[#D4B07A] mb-4">Hizmetlerimiz</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/75">
              <li>
                <Link href="/hizmetler/kuvet-boyama" className="hover:text-[#D4B07A] transition-colors">
                  01. Küvet Boyama &amp; Yenileme
                </Link>
              </li>
              <li>
                <Link href="/hizmetler/mastik-uygulama" className="hover:text-[#D4B07A] transition-colors">
                  02. Mastik Uygulama
                </Link>
              </li>
              <li>
                <Link href="/hizmetler/mermer-silim-cila" className="hover:text-[#D4B07A] transition-colors">
                  03. Mermer Silim &amp; Cila
                </Link>
              </li>
              <li>
                <Link href="/hizmetler/kompozit-panel-boyama" className="hover:text-[#D4B07A] transition-colors">
                  04. Kompozit Panel Boyama
                </Link>
              </li>
              <li>
                <Link href="/oncesi-sonrasi" className="hover:text-[#D4B07A] transition-colors">
                  Öncesi &amp; Sonrası
                </Link>
              </li>
              <li>
                <Link href="/hakkimizda" className="hover:text-[#D4B07A] transition-colors">
                  Hakkımızda
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-[#D4B07A] mb-4">Bağlantılar</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/75">
              <li>
                <a
                  href="https://ikincielaquapark.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D4B07A] transition-colors"
                >
                  <span>EYS Aquapark (İkinci El Kaydırak)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <Link href="/teklif-al" className="hover:text-[#D4B07A] transition-colors">
                  Ücretsiz Teklif Formu
                </Link>
              </li>
              <li className="pt-2 border-t border-white/10">
                <Link href="/yasal-bilgilendirme" className="hover:text-[#D4B07A] transition-colors">
                  Yasal Bilgilendirme
                </Link>
              </li>
              <li>
                <Link href="/kvkk" className="hover:text-[#D4B07A] transition-colors">
                  KVKK Aydınlatma Metni
                </Link>
              </li>
              <li>
                <Link href="/gizlilik-politikasi" className="hover:text-[#D4B07A] transition-colors">
                  Gizlilik Politikası
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-[#D4B07A] mb-4">İletişim</h3>
            <ul className="space-y-3 text-sm text-[#FAF8F4]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4B07A] shrink-0 mt-0.5" />
                <a href={telHref} className="hover:text-[#D4B07A] font-semibold">
                  {settings.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4B07A] shrink-0 mt-0.5" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#D4B07A]">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4B07A] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
            </ul>
            <div className="mt-5 pt-4 border-t border-white/10">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-white/45 hover:text-[#D4B07A] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Yönetim Paneli</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} {settings.brandName} — {settings.companyLegalName}</p>
          <p>{settings.address}</p>
        </div>
      </div>
    </footer>
  );
}
