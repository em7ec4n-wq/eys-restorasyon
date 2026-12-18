import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { ProcessSection } from '@/components/ProcessSection';
import { QuoteBanner } from '@/components/QuoteBanner';

export const metadata: Metadata = {
  title: 'Hakkımızda | EYS Restorasyon',
  description: 'EYS Boya Mermercilik Temizlik İnşaat Otelcilik Sanayi ve Ticaret Limited Şirketi hakkında.',
};

export default function HakkimizdaPage() {
  return (
    <>
      <PageHeader
        title="Hakkımızda"
        subtitle="EYS Boya Mermercilik Temizlik İnşaat Otelcilik Sanayi ve Ticaret Limited Şirketi güvencesiyle profesyonel yüzey restorasyonu."
        breadcrumbs={[{ label: 'Hakkımızda' }]}
      />
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10 space-y-5 text-[15.5px] text-[#102D45]/85 leading-relaxed">
          <h2 className="font-serif font-bold text-3xl text-[#102D45]">
            Antalya Merkezli Profesyonel Yüzey Yenileme Uzmanı
          </h2>
          <div className="w-14 h-[3.5px] rounded-full bg-[#FFDD00]" />
          <p>
            <strong>EYS Restorasyon</strong>, Antalya Kepez merkezli{' '}
            <strong>EYS Boya Mermercilik Temizlik İnşaat Otelcilik Sanayi ve Ticaret Limited Şirketi</strong>{' '}
            bünyesinde; küvet boyama, banyo ve ıslak zemin mastik uygulaması ile mermer silim &amp;
            kristalize cila alanlarında uzmanlaşmış bir restorasyon markasıdır.
          </p>
          <p>
            Otel, tatil köyü, villa ve konut projelerinde yüksek kırım-döküm maliyetlerine gerek
            bırakmadan, yerinde ve temiz işçilikle yüzeylere ilk günkü parlaklığını geri
            kazandırıyoruz.
          </p>
        </div>
      </section>
      <ProcessSection />
      <QuoteBanner />
    </>
  );
}
