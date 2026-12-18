import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası | EYS Restorasyon',
  description: 'EYS Restorasyon gizlilik politikası.',
};

export default function GizlilikPage() {
  return (
    <>
      <PageHeader title="Gizlilik Politikası" breadcrumbs={[{ label: 'Gizlilik Politikası' }]} />
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10 space-y-5 text-[15px] text-[#102D45]/85 leading-relaxed">
          <p>
            EYS Restorasyon web sitesi SSL/HTTPS şifrelemesi ile korunmaktadır. Paylaştığınız
            iletişim bilgileri izniniz olmadan üçüncü taraflarla paylaşılmaz.
          </p>
        </div>
      </section>
    </>
  );
}
