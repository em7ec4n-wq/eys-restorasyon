import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { SiteStoreProvider } from '@/lib/store';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFloatingButton } from '@/components/WhatsAppFloatingButton';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'EYS Restorasyon | Küvet Boyama, Mastik Uygulama ve Mermer Silim Cila',
    template: '%s | EYS Restorasyon',
  },
  description:
    'EYS Restorasyon (EYS Boya Mermercilik Ltd. Şti.) — Antalya ve Türkiye genelinde kırmadan dökmeden yerinde küvet boyama, antibakteriyel mastik uygulaması ve profesyonel mermer silim cila hizmetleri.',
  keywords: [
    'EYS Restorasyon',
    'küvet boyama',
    'antalya küvet boyama',
    'emaye küvet boyama',
    'akrilik küvet boyama',
    'duş teknesi boyama',
    'jakuzi boyama',
    'banyo yenileme kırmadan',
    'mastik uygulama',
    'küvet silikon yenileme',
    'duşakabin mastik',
    'antibakteriyel mastik uygulaması',
    'mermer silim cila',
    'antalya mermer silim',
    'otel mermer parlatma',
    'kristalize mermer cila',
    'traverten silim',
    'bathtub refinishing antalya',
    'marble polishing antalya',
  ],
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#102D45',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#102D45] antialiased">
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
