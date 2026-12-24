import React from 'react';
import { ArchitecturalHero } from '@/components/ArchitecturalHero';
import { EditorialServices } from '@/components/EditorialServices';
import { RealVideoShowcase } from '@/components/RealVideoShowcase';
import { RealBeforeAfterSection } from '@/components/RealBeforeAfterSection';
import { RealPhotoGallery } from '@/components/RealPhotoGallery';
import { ServiceFinder } from '@/components/ServiceFinder';
import { FaqSection } from '@/components/FaqSection';
import { QuoteBanner } from '@/components/QuoteBanner';

export default function HomePage() {
  return (
    <>
      <ArchitecturalHero />
      <EditorialServices />
      <RealVideoShowcase />
      <RealBeforeAfterSection />
      <RealPhotoGallery />
      <ServiceFinder />
      <FaqSection />
      <QuoteBanner />
    </>
  );
}
