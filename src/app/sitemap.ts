import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://eys-restorasyon.onizlememerkezi.com';
  const routes = [
    '',
    '/hizmetler/kuvet-boyama',
    '/hizmetler/mastik-uygulama',
    '/hizmetler/mermer-silim-cila',
    '/hizmetler/kompozit-panel-boyama',
    '/oncesi-sonrasi',
    '/hakkimizda',
    '/teklif-al',
    '/iletisim',
    '/yasal-bilgilendirme',
    '/kvkk',
    '/gizlilik-politikasi',
  ];
  return routes.map((r) => ({
    url: `${base}${r}/`,
    lastModified: new Date(),
    changeFrequency: r === '' ? 'weekly' : 'monthly',
    priority: r === '' ? 1 : 0.8,
  }));
}
