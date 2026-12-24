'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_SITE_DATA,
  SiteData,
  QuoteRequest,
  SiteSettings,
} from '@/data/initialData';

const STORAGE_KEY = 'eys_restorasyon_real_v2';

interface SiteStoreContextValue {
  data: SiteData;
  updateSettings: (partial: Partial<SiteSettings>) => void;
  addQuote: (quote: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>) => QuoteRequest;
  updateQuoteStatus: (id: string, status: QuoteRequest['status']) => void;
  deleteQuote: (id: string) => void;
  resetAllData: () => void;
  buildWhatsAppUrl: (message: string) => string;
}

const SiteStoreContext = createContext<SiteStoreContextValue | null>(null);

export function SiteStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(INITIAL_SITE_DATA);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SiteData>;
        setData({
          ...INITIAL_SITE_DATA,
          ...parsed,
          settings: {
            ...INITIAL_SITE_DATA.settings,
            ...(parsed.settings || {}),
          },
        });
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = useCallback((updater: (prev: SiteData) => SiteData) => {
    setData((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const updateSettings = useCallback(
    (partial: Partial<SiteSettings>) => {
      persist((prev) => ({ ...prev, settings: { ...prev.settings, ...partial } }));
    },
    [persist]
  );

  const addQuote = useCallback(
    (quote: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>) => {
      const created: QuoteRequest = {
        ...quote,
        id: `qt-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'yeni',
      };
      persist((prev) => ({ ...prev, quotes: [created, ...prev.quotes] }));
      return created;
    },
    [persist]
  );

  const updateQuoteStatus = useCallback(
    (id: string, status: QuoteRequest['status']) => {
      persist((prev) => ({
        ...prev,
        quotes: prev.quotes.map((q) => (q.id === id ? { ...q, status } : q)),
      }));
    },
    [persist]
  );

  const deleteQuote = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        quotes: prev.quotes.filter((q) => q.id !== id),
      }));
    },
    [persist]
  );

  const resetAllData = useCallback(() => {
    setData(INITIAL_SITE_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const buildWhatsAppUrl = useCallback(
    (message: string) => {
      const cleanNumber = data.settings.whatsappNumber.replace(/\D/g, '') || '905519988189';
      return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
    },
    [data.settings.whatsappNumber]
  );

  return (
    <SiteStoreContext.Provider
      value={{
        data,
        updateSettings,
        addQuote,
        updateQuoteStatus,
        deleteQuote,
        resetAllData,
        buildWhatsAppUrl,
      }}
    >
      {children}
    </SiteStoreContext.Provider>
  );
}

export function useSiteStore() {
  const ctx = useContext(SiteStoreContext);
  if (!ctx) throw new Error('useSiteStore must be used inside SiteStoreProvider');
  return ctx;
}
