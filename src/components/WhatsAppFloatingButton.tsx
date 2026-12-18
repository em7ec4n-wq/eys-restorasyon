'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSiteStore } from '@/lib/store';

export function WhatsAppFloatingButton() {
  const { buildWhatsAppUrl } = useSiteStore();
  const msg =
    'Merhaba EYS Restorasyon, küvet boyama, mastik uygulaması veya mermer silim cila hizmetleriniz hakkında bilgi almak istiyorum.';

  return (
    <a
      href={buildWhatsAppUrl(msg)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden bilgi al"
      className="fixed bottom-5 right-5 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] hover:scale-105 hover:bg-[#1ebe5d] transition-all"
    >
      <MessageCircle className="w-7 h-7 fill-white text-white" />
    </a>
  );
}
