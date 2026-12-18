import type { Metadata } from 'next';
import { SERVICES_META } from '@/data/initialData';
import { ServiceDetailPageContent } from '@/components/ServiceDetailPageContent';

const meta = SERVICES_META['mermer-silim-cila'];

export const metadata: Metadata = {
  title: meta.seoTitle,
  description: meta.seoDescription,
};

export default function MermerSilimCilaPage() {
  return <ServiceDetailPageContent slug="mermer-silim-cila" />;
}
