'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Inbox, Settings, ExternalLink, CheckCircle2, Trash2, MessageCircle } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export default function AdminPage() {
  const store = useSiteStore();
  const { data } = store;
  const [tab, setTab] = useState<'quotes' | 'settings'>('quotes');
  const [settingsForm, setSettingsForm] = useState(data.settings);
  const [toast, setToast] = useState<string | null>(null);

  React.useEffect(() => {
    setSettingsForm(data.settings);
  }, [data.settings]);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F4F8FA] py-10">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <h1 className="font-serif font-bold text-3xl text-[#102D45]">EYS Restorasyon Yönetim Paneli</h1>
            <p className="text-sm text-[#102D45]/70 mt-1">Teklif talepleri, WhatsApp, iletişim ve sosyal medya yönetimi</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#102D45]/15 text-xs font-semibold text-[#102D45]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Siteyi Görüntüle</span>
          </Link>
        </div>

        {toast && (
          <div className="mb-5 flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-xl text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => setTab('quotes')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
              tab === 'quotes' ? 'bg-[#102D45] text-white' : 'bg-white text-[#102D45] border border-[#102D45]/10'
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Teklif Talepleri ({data.quotes.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('settings')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${
              tab === 'settings' ? 'bg-[#102D45] text-white' : 'bg-white text-[#102D45] border border-[#102D45]/10'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>İletişim &amp; WhatsApp Ayarları</span>
          </button>
        </div>

        {tab === 'quotes' && (
          <div className="bg-white rounded-[16px] border border-[#102D45]/10 p-6">
            {data.quotes.length === 0 ? (
              <p className="text-sm text-[#102D45]/65 py-8 text-center">
                Henüz kayıtlı teklif talebi bulunmuyor.
              </p>
            ) : (
              <div className="space-y-3">
                {data.quotes.map((q) => (
                  <div key={q.id} className="border border-[#102D45]/10 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-sm text-[#102D45]">
                        {q.fullName} {q.companyName && `— ${q.companyName}`}
                      </p>
                      <p className="text-xs text-[#102D45]/75 mt-0.5">
                        {q.phone} • {q.city} • {q.service}
                      </p>
                      {q.notes && <p className="text-xs text-[#102D45]/70 mt-1">{q.notes}</p>}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={store.buildWhatsAppUrl(`Merhaba ${q.fullName}, ${q.service} talebinizle ilgili dönüş yapıyoruz.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#25D366] text-white"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => store.deleteQuote(q.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'settings' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              store.updateSettings(settingsForm);
              notify('Ayarlar kaydedildi.');
            }}
            className="bg-white rounded-[16px] border border-[#102D45]/10 p-6 space-y-4 max-w-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">WhatsApp (905XXXXXXXXX)</label>
                <input
                  value={settingsForm.whatsappNumber}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                  className="w-full rounded-xl border border-[#102D45]/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Görünen Telefon</label>
                <input
                  value={settingsForm.phoneDisplay}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phoneDisplay: e.target.value })}
                  className="w-full rounded-xl border border-[#102D45]/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">E-posta</label>
                <input
                  value={settingsForm.email}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="w-full rounded-xl border border-[#102D45]/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Instagram Linki</label>
                <input
                  value={settingsForm.instagramUrl}
                  onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                  className="w-full rounded-xl border border-[#102D45]/20 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Adres</label>
              <input
                value={settingsForm.address}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                className="w-full rounded-xl border border-[#102D45]/20 px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-[#FFDD00] text-[#102D45] font-semibold text-sm cursor-pointer"
            >
              Ayarları Kaydet
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
