import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { RealVideoShowcase } from '@/components/RealVideoShowcase';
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
      <section className="py-14 lg:py-20 bg-[#FAF8F4]">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10 space-y-5 text-[15.5px] text-[#57534E] leading-relaxed">
          <h2 className="font-serif font-semibold text-3xl sm:text-4xl text-[#161514]">
            Antalya Merkezli Profesyonel Yüzey Yenileme Uzmanı
          </h2>
          <div className="w-14 h-[2px] bg-[#B88B4A]" />
          <p>
            <strong className="text-[#161514]">EYS Restorasyon</strong>, Antalya Kepez merkezli{' '}
            <strong className="text-[#161514]">
              EYS Boya Mermercilik Temizlik İnşaat Otelcilik Sanayi ve Ticaret Limited Şirketi
            </strong>{' '}
            bünyesinde; küvet boyama, banyo ve ıslak zemin mastik uygulaması ile mermer silim &amp;
            kristalize cila alanlarında uzmanlaşmış bir restorasyon markasıdır.
          </p>
          <p>
            Otel, tatil köyü, villa ve konut projelerinde kırım-döküm maliyetlerine gerek
            bırakmadan, yerinde maskeleme ve profesyonel ekipmanlarla yüzeylere ilk günkü
            parlaklığını geri kazandırıyoruz.
          </p>
        </div>
      </section>
      <RealVideoShowcase />
      <QuoteBanner />
    </>
  );
}
