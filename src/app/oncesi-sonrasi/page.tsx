import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { BeforeAfterSection } from '@/components/BeforeAfterSection';
import { ServiceWindowsCards } from '@/components/ServiceWindowsCards';
import { QuoteBanner } from '@/components/QuoteBanner';

export const metadata: Metadata = {
  title: 'Öncesi ve Sonrası | EYS Restorasyon',
  description: 'Küvet boyama, mastik uygulaması ve mermer silim cila öncesi ve sonrası karşılaştırmaları.',
};

export default function OncesiSonrasiPage() {
  return (
    <>
      <PageHeader
        title="Öncesi ve Sonrası"
        subtitle="Kırmadan dökmeden gerçekleştirdiğimiz küvet boyama, mastik ve mermer yenileme dönüşümleri."
        breadcrumbs={[{ label: 'Öncesi ve Sonrası' }]}
      />
      <BeforeAfterSection />
      <div className="pt-4">
        <ServiceWindowsCards />
      </div>
      <QuoteBanner />
    </>
  );
}
