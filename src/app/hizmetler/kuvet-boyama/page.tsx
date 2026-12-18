import type { Metadata } from 'next';
import { SERVICES_META } from '@/data/initialData';
import { ServiceDetailPageContent } from '@/components/ServiceDetailPageContent';

const meta = SERVICES_META['kuvet-boyama'];

export const metadata: Metadata = {
  title: meta.seoTitle,
  description: meta.seoDescription,
};

export default function KuvetBoyamaPage() {
  return <ServiceDetailPageContent slug="kuvet-boyama" />;
}
