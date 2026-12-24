import type { Metadata } from 'next';
import { SERVICES_META } from '@/data/initialData';
import { ServiceDetailPageContent } from '@/components/ServiceDetailPageContent';

const meta = SERVICES_META['kompozit-panel-boyama'];

export const metadata: Metadata = {
  title: meta.seoTitle,
  description: meta.seoDescription,
};

export default function KompozitPanelBoyamaPage() {
  return <ServiceDetailPageContent slug="kompozit-panel-boyama" />;
}
