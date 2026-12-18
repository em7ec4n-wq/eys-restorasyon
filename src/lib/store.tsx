'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_SITE_DATA,
  SiteData,
  HeroSlide,
  BeforeAfterItem,
  QuoteRequest,
  SiteSettings,
} from '@/data/initialData';

const STORAGE_KEY = 'eys_restorasyon_site_data_v1';

interface SiteStoreContextValue {
  data: SiteData;
  updateSettings: (partial: Partial<SiteSettings>) => void;
  addSlide: (slide: HeroSlide) => void;
  updateSlide: (id: string, partial: Partial<HeroSlide>) => void;
  deleteSlide: (id: string) => void;
  addBeforeAfter: (item: BeforeAfterItem) => void;
  deleteBeforeAfter: (id: string) => void;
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

  const addSlide = useCallback(
    (slide: HeroSlide) => {
      persist((prev) => ({ ...prev, heroSlides: [...prev.heroSlides, slide] }));
    },
    [persist]
  );

  const updateSlide = useCallback(
    (id: string, partial: Partial<HeroSlide>) => {
      persist((prev) => ({
        ...prev,
        heroSlides: prev.heroSlides.map((s) => (s.id === id ? { ...s, ...partial } : s)),
      }));
    },
    [persist]
  );

  const deleteSlide = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        heroSlides: prev.heroSlides.filter((s) => s.id !== id),
      }));
    },
    [persist]
  );

  const addBeforeAfter = useCallback(
    (item: BeforeAfterItem) => {
      persist((prev) => ({ ...prev, beforeAfterItems: [item, ...prev.beforeAfterItems] }));
    },
    [persist]
  );

  const deleteBeforeAfter = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        beforeAfterItems: prev.beforeAfterItems.filter((b) => b.id !== id),
      }));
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
        addSlide,
        updateSlide,
        deleteSlide,
        addBeforeAfter,
        deleteBeforeAfter,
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
