import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { SiteStoreProvider } from '@/lib/store';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFloatingButton } from '@/components/WhatsAppFloatingButton';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'EYS Restorasyon | Küvet Boyama, Mastik Uygulama & Mermer Silim Cila',
    template: '%s | EYS Restorasyon',
  },
  description:
    'EYS Restorasyon (EYS Boya Mermercilik Ltd. Şti.) — Antalya ve Türkiye genelinde kırmadan dökmeden yerinde küvet boyama, antibakteriyel mastik uygulaması ve elmas mermer silim cila.',
  keywords: [
    'EYS Restorasyon',
    'küvet boyama',
    'antalya küvet boyama',
    'emaye küvet boyama',
    'akrilik küvet boyama',
    'duş teknesi boyama',
    'jakuzi boyama',
    'mastik uygulama',
    'küvet silikon yenileme',
    'duşakabin mastik',
    'mermer silim cila',
    'antalya mermer silim',
    'otel mermer parlatma',
    'kristalize mermer cila',
    'kompozit panel boyama',
    'alüminyum kompozit boyama',
    'dış cephe kompozit boyama',
    'püskürtmeli boya sistemleri',
  ],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#161514',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${jakarta.variable} ${cormorant.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#161514] antialiased">
        <SiteStoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloatingButton />
        </SiteStoreProvider>
      </body>
    </html>
  );
}
