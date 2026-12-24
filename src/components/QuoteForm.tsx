'use client';

import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, ChevronDown, Send } from 'lucide-react';
import { TURKEY_CITIES } from '@/data/cities';
import { useSiteStore } from '@/lib/store';

const SERVICE_OPTIONS = [
  'Küvet Boyama & Yenileme',
  'Mastik Uygulama (Küvet / Duşakabin / Islak Zemin)',
  'Mermer Silim & Kristalize Cila',
  'Kompozit Panel Boyama (Dış Cephe / Bina)',
  'Otel Toplu Oda Bakım & Restorasyon',
  'Diğer Püskürtmeli Boya / Yüzey Yenileme Talebi',
];

export function QuoteForm({ defaultService = '' }: { defaultService?: string }) {
  const { addQuote, buildWhatsAppUrl } = useSiteStore();
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Antalya');
  const [service, setService] = useState(defaultService || SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    addQuote({
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      phone: phone.trim(),
      city: city || 'Antalya',
      service,
      notes: notes.trim(),
    });
    setSubmitted(true);
  };

  const whatsappSummary = `Merhaba EYS Restorasyon, teklif talebimi paylaşıyorum:
Ad Soyad: ${fullName || '-'}
Firma / Otel: ${companyName || '-'}
Telefon: ${phone || '-'}
Şehir: ${city || '-'}
Hizmet: ${service}
Açıklama: ${notes || '-'}`;

  if (submitted) {
    return (
      <div className="bg-[#E5F5F7] border border-[#00A9B5]/25 rounded-[16px] p-7 sm:p-9 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#00A9B5] text-white flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-serif font-bold text-2xl text-[#102D45]">Teklif Talebiniz Alındı</h3>
        <p className="text-sm sm:text-base text-[#102D45]/80 max-w-md mx-auto">
          Talebiniz kaydedildi. Daha hızlı dönüş almak için tek tıkla WhatsApp üzerinden de
          iletebilirsiniz.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={buildWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp&apos;tan Hızlı Gönder</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFullName('');
              setCompanyName('');
              setPhone('');
              setNotes('');
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#102D45]/20 text-[#102D45] font-medium text-sm cursor-pointer"
          >
            Yeni Talep Oluştur
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[16px] border border-[#102D45]/10 shadow-[0_8px_32px_rgba(16,45,69,0.06)] p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="q-name" className="block text-sm font-semibold text-[#102D45] mb-1.5">
            Ad Soyad <span className="text-red-600">*</span>
          </label>
          <input
            id="q-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Adınız Soyadınız"
            className="w-full rounded-xl border border-[#102D45]/20 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A9B5]"
          />
        </div>

        <div>
          <label htmlFor="q-company" className="block text-sm font-semibold text-[#102D45] mb-1.5">
            Otel / Firma Adı (Opsiyonel)
          </label>
          <input
            id="q-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Otel, site veya firma adı"
            className="w-full rounded-xl border border-[#102D45]/20 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A9B5]"
          />
        </div>

        <div>
          <label htmlFor="q-phone" className="block text-sm font-semibold text-[#102D45] mb-1.5">
            Telefon <span className="text-red-600">*</span>
          </label>
          <input
            id="q-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="05XX XXX XX XX"
            className="w-full rounded-xl border border-[#102D45]/20 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A9B5]"
          />
        </div>

        <div>
          <label htmlFor="q-city" className="block text-sm font-semibold text-[#102D45] mb-1.5">
            Şehir
          </label>
          <div className="relative">
            <select
              id="q-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#102D45]/20 bg-white px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A9B5]"
            >
              {TURKEY_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#102D45]/60 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="q-service" className="block text-sm font-semibold text-[#102D45] mb-1.5">
          Hizmet Seçimi
        </label>
        <div className="relative">
          <select
            id="q-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full appearance-none rounded-xl border border-[#102D45]/20 bg-white px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A9B5]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#102D45]/60 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div>
        <label htmlFor="q-notes" className="block text-sm font-semibold text-[#102D45] mb-1.5">
          Açıklama
        </label>
        <textarea
          id="q-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Küvet sayısı, mermer metrekare bilgisi veya mastik uygulanacak alan hakkında kısa bilgi yazabilirsiniz..."
          className="w-full rounded-xl border border-[#102D45]/20 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A9B5]"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-sm bg-[#161514] text-[#D4B07A] font-bold text-sm uppercase tracking-wider hover:bg-[#B88B4A] hover:text-[#161514] transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Teklif Talebini Gönder</span>
        </button>

        <a
          href={buildWhatsAppUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-[#161514]/20 text-[#161514] font-semibold text-sm hover:border-[#B88B4A] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366]" />
          <span>WhatsApp ile Gönder</span>
        </a>
      </div>
    </form>
  );
}
