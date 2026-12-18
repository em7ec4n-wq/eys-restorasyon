import React from 'react';
import { HeroSlider } from '@/components/HeroSlider';
import { TrustStrip } from '@/components/TrustStrip';
import { ServiceFinder } from '@/components/ServiceFinder';
import { ServiceWindowsCards } from '@/components/ServiceWindowsCards';
import { BeforeAfterSection } from '@/components/BeforeAfterSection';
import { SpaceSolutionsSection } from '@/components/SpaceSolutionsSection';
import { ProcessSection } from '@/components/ProcessSection';
import { FaqSection } from '@/components/FaqSection';
import { QuoteBanner } from '@/components/QuoteBanner';

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TrustStrip />
      <ServiceFinder />
      <ServiceWindowsCards />
      <BeforeAfterSection />
      <SpaceSolutionsSection />
      <ProcessSection />
      <FaqSection />
      <QuoteBanner />
    </>
  );
}
