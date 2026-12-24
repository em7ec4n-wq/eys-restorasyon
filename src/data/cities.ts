export const TURKEY_CITIES: string[] = [
  'Antalya',
  'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Aksaray', 'Amasya', 'Ankara',
  'Ardahan', 'Artvin', 'Aydın', 'Balıkesir', 'Bartın', 'Batman', 'Bayburt', 'Bilecik',
  'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum',
  'Denizli', 'Diyarbakır', 'Düzce', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir',
  'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari', 'Hatay', 'Iğdır', 'Isparta', 'İstanbul',
  'İzmir', 'Kahramanmaraş', 'Karabük', 'Karaman', 'Kars', 'Kastamonu', 'Kayseri', 'Kırıkkale',
  'Kırklareli', 'Kırşehir', 'Kilis', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa',
  'Mardin', 'Mersin', 'Muğla', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Osmaniye',
  'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 'Şanlıurfa', 'Şırnak',
  'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Uşak', 'Van', 'Yalova', 'Yozgat', 'Zonguldak',
];

export const SERVICE_TYPES = [
  { value: 'Tümü', label: 'Tüm Hizmetler', slug: '' },
  { value: 'Küvet Boyama & Yenileme', label: 'Küvet Boyama', slug: 'kuvet-boyama' },
  { value: 'Mastik Uygulama', label: 'Mastik Uygulama', slug: 'mastik-uygulama' },
  { value: 'Mermer Silim & Cila', label: 'Mermer Silim & Cila', slug: 'mermer-silim-cila' },
  { value: 'Kompozit Panel Boyama', label: 'Kompozit Panel Boyama', slug: 'kompozit-panel-boyama' },
] as const;

export const SPACE_TYPES = [
  'Otel / Tatil Köyü',
  'Konut / Villa',
  'Apart / Rezidans',
  'İş Yeri / Ticari Mekan',
] as const;
