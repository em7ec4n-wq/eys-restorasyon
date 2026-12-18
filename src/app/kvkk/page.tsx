import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni | EYS Restorasyon',
  description: '6698 sayılı KVKK kapsamında aydınlatma metni.',
};

export default function KvkkPage() {
  return (
    <>
      <PageHeader title="KVKK Aydınlatma Metni" breadcrumbs={[{ label: 'KVKK' }]} />
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-10 space-y-5 text-[15px] text-[#102D45]/85 leading-relaxed">
          <div className="bg-[#E5F5F7] border border-[#00A9B5]/20 rounded-[16px] p-5 text-sm text-[#102D45] space-y-1">
            <p><strong>Veri Sorumlusu:</strong> EYS Boya Mermercilik Temizlik İnşaat Otelcilik Sanayi ve Ticaret Limited Şirketi (EYS Restorasyon)</p>
            <p><strong>Adres:</strong> Varsak Menderes Mah. 6951 Sk. No: 7, Kepez / Antalya</p>
            <p><strong>İletişim:</strong> 0551 998 81 89 • eysboya@gmail.com</p>
          </div>
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca teklif ve iletişim formları
            üzerinden paylaştığınız bilgiler yalnızca talebinizin değerlendirilmesi ve size geri
            dönüş yapılması amacıyla işlenir.
          </p>
        </div>
      </section>
    </>
  );
}
