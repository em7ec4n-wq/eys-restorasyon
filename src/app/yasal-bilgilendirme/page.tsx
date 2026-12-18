import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Yasal Bilgilendirme | EYS Restorasyon',
  description: 'EYS Restorasyon yasal bilgilendirme metni.',
};

export default function YasalPage() {
  return (
    <>
      <PageHeader title="Yasal Bilgilendirme" breadcrumbs={[{ label: 'Yasal Bilgilendirme' }]} />
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10 space-y-5 text-[15px] text-[#102D45]/85 leading-relaxed">
          <div className="bg-[#E5F5F7] border border-[#00A9B5]/20 rounded-[16px] p-5 text-sm text-[#102D45] space-y-1">
            <p><strong>Ticari Unvan:</strong> EYS Boya Mermercilik Temizlik İnşaat Otelcilik Sanayi ve Ticaret Limited Şirketi</p>
            <p><strong>Marka:</strong> EYS Restorasyon</p>
            <p><strong>Adres:</strong> Varsak Menderes Mah. 6951 Sk. No: 7, Kepez / Antalya</p>
            <p><strong>Telefon:</strong> 0551 998 81 89 • <strong>E-posta:</strong> eysboya@gmail.com</p>
          </div>
          <p>
            Bu web sitesi EYS Restorasyon tarafından sunulan küvet boyama, mastik uygulaması ve
            mermer silim &amp; cila hizmetleri hakkında bilgilendirme amacıyla hazırlanmıştır.
          </p>
        </div>
      </section>
    </>
  );
}
