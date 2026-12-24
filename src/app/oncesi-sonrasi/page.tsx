import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { RealBeforeAfterSection } from '@/components/RealBeforeAfterSection';
import { RealPhotoGallery } from '@/components/RealPhotoGallery';
import { QuoteBanner } from '@/components/QuoteBanner';

export const metadata: Metadata = {
  title: 'Öncesi ve Sonrası | EYS Restorasyon',
  description: 'Küvet boyama, mastik uygulaması ve mermer silim cila gerçek öncesi ve sonrası fotoğrafları.',
};

export default function OncesiSonrasiPage() {
  return (
    <>
      <PageHeader
        title="Gerçek Öncesi & Sonrası"
        subtitle="Sahada gerçekleştirdiğimiz küvet boyama, mastik yenileme ve mermer silim cila uygulamalarından gerçek karşılaştırmalar."
        breadcrumbs={[{ label: 'Öncesi & Sonrası' }]}
      />
      <RealBeforeAfterSection />
      <RealPhotoGallery />
      <QuoteBanner />
    </>
  );
}
