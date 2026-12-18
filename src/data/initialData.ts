export type ServiceSlug = 'kuvet-boyama' | 'mastik-uygulama' | 'mermer-silim-cila';

export type PublishStatus = 'published' | 'draft';

export interface ServiceDetail {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  highlights: string[];
  applications: string[];
  processSteps: { title: string; desc: string }[];
  isConcept: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface HeroSlide {
  id: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  ctaHref: string;
  isConcept: boolean;
  status: PublishStatus;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  isConcept: boolean;
  status: PublishStatus;
}

export interface QuoteRequest {
  id: string;
  fullName: string;
  companyName: string;
  phone: string;
  city: string;
  service: string;
  notes: string;
  createdAt: string;
  status: 'yeni' | 'incelendi' | 'tamamlandi';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteSettings {
  brandName: string;
  slogan: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  address: string;
  companyLegalName: string;
  workingHours: string;
  instagramUrl: string;
  instagramHandle: string;
  facebookUrl: string;
  facebookName: string;
  seoTitle: string;
  seoDescription: string;
}

export interface SiteData {
  settings: SiteSettings;
  heroSlides: HeroSlide[];
  beforeAfterItems: BeforeAfterItem[];
  faqs: FaqItem[];
  quotes: QuoteRequest[];
}

export const SERVICES_META: Record<ServiceSlug, ServiceDetail> = {
  'kuvet-boyama': {
    slug: 'kuvet-boyama',
    title: 'Küvet Boyama & Yenileme',
    shortTitle: 'Küvet Boyama',
    badge: 'Kırmadan • Dökmeden • Yerinde',
    tagline: 'Emaye, Akrilik, Döküm Küvet, Jakuzi & Duş Teknesi',
    description:
      'Sararmış, çizilmiş veya matlaşmış küvet, duş teknesi, jakuzi ve lavaboları kırmadan, fayanslara zarar vermeden profesyonel püskürtmeli boya sistemleriyle ilk günkü parlaklığına kavuşturuyoruz.',
    longDescription:
      'EYS Restorasyon olarak otel, tatil köyü, villa ve konut banyolarındaki yıpranmış küvet ve duş teknelerini yüksek maliyetli kırım-döküm işlerine gerek kalmadan yerinde yeniliyoruz. Yüzey temizliği, çatlak-çizik onarımı, astar ve özel püskürtmeli boya uygulamasıyla pürüzsüz, parlak ve uzun ömürlü bir kaplama elde ediyoruz.',
    image: '/images/kuvet-boyama.webp',
    highlights: [
      'Fayans kırmadan ve banyoda moloz çıkarmadan yerinde uygulama',
      'Emaye, döküm, akrilik küvet, duş teknesi, jakuzi ve lavabo yenileme',
      'Püskürtmeli boya teknolojisi ile pürüzsüz, porselen parlaklığında yüzey',
      'Otel ve toplu oda projelerinde hızlı, planlı ve temiz teslimat',
    ],
    applications: [
      'Akrilik & Fiberglas Küvet Boyama',
      'Emaye & Döküm Küvet Restorasyonu',
      'Duş Teknesi & Jakuzi Yenileme',
      'Lavabo & Seramik Yüzey Onarımı',
    ],
    processSteps: [
      {
        title: 'Yüzey Hazırlığı & Zımpara',
        desc: 'Kireç, sabun artığı ve eski yüzey deformasyonları kimyasal temizlik ve zımpara ile giderilir.',
      },
      {
        title: 'Çatlak & Çizik Onarımı',
        desc: 'Yüzeydeki kırık, çatlak veya pas izleri özel dolgu macunları ile pürüzsüzleştirilir.',
      },
      {
        title: 'Astar & Püskürtmeli Boya',
        desc: 'Yüksek tutunma sağlayan astar sonrası çok katmanlı püskürtmeli parlak boya uygulanır.',
      },
      {
        title: 'Kuruma & Teslimat',
        desc: 'Kontroller tamamlanır, banyo tertemiz şekilde kullanıma hazır hale getirilir.',
      },
    ],
    isConcept: true,
    seoTitle: 'Küvet Boyama & Yenileme | EYS Restorasyon Antalya',
    seoDescription:
      'Kırmadan, dökmeden yerinde profesyonel küvet boyama, duş teknesi ve jakuzi yenileme hizmeti. EYS Restorasyon Antalya — 0551 998 81 89.',
  },
  'mastik-uygulama': {
    slug: 'mastik-uygulama',
    title: 'Mastik Uygulama',
    shortTitle: 'Mastik Uygulama',
    badge: 'Su Yalıtımlı • Antibakteriyel • Temiz İşçilik',
    tagline: 'Küvet Kenarı, Duşakabin, Banyo & Islak Zemin İzolasyonu',
    description:
      'Kararmış, küflenmiş veya açılmış eski silikonları tamamen temizleyip küvet, duşakabin, lavabo ve ıslak zemin birleşimlerine uzun ömürlü, küflenmeye dayanıklı profesyonel mastik uygulaması yapıyoruz.',
    longDescription:
      'Banyo ve otel odalarında su sızıntısının, kötü kokunun ve kararmanın en yaygın sebebi yıpranmış derz ve silikonlardır. EYS Restorasyon olarak eski silikon kalıntılarını yüzeye zarar vermeden kazıyor, kurutma ve maskeleme sonrası antibakteriyel, elastik ve yüksek yapışma gücüne sahip profesyonel mastik uygulamasıyla tertemiz hatlar oluşturuyoruz.',
    image: '/images/mastik-uygulama.webp',
    highlights: [
      'Eski, kararmış ve küflenmiş silikonların tamamen sökülüp temizlenmesi',
      'Küf ve bakteri oluşumuna dirençli, suya tam dayanıklı profesyonel mastik',
      'Küvet, duşakabin, lavabo, tezgah ve seramik birleşimlerinde kusursuz hatlar',
      'Otel katları, rezidanslar ve konutlar için hızlı ve temiz uygulama',
    ],
    applications: [
      'Küvet & Duş Teknesi Kenar Mastiği',
      'Duşakabin & Cam Birleşim İzolasyonu',
      'Lavabo, Tezgah & Seramik Derz Yenileme',
      'Otel Banyosu Toplu Mastik Bakımı',
    ],
    processSteps: [
      {
        title: 'Eski Silikon Sökümü',
        desc: 'Kararmış ve yıpranmış eski silikonlar yüzeyi çizmeden tamamen temizlenir.',
      },
      {
        title: 'Temizlik & Kurutma',
        desc: 'Derz araları hijyenik solüsyonlarla arındırılır ve tamamen kurutulur.',
      },
      {
        title: 'Hassas Mastik Çekimi',
        desc: 'Maskeleme ile antibakteriyel, elastik ve suya dayanıklı mastik çekilir.',
      },
      {
        title: 'Pürüzsüz Bitiş & Kontrol',
        desc: 'Düzgün köşe ve birleşim hatlarıyla sızdırmazlık kontrolü yapılarak teslim edilir.',
      },
    ],
    isConcept: true,
    seoTitle: 'Mastik Uygulama | Küvet & Banyo Silikon Yenileme — EYS Restorasyon',
    seoDescription:
      'Küvet kenarı, duşakabin, lavabo ve otel banyoları için antibakteriyel, su yalıtımlı profesyonel mastik uygulaması. EYS Restorasyon Antalya.',
  },
  'mermer-silim-cila': {
    slug: 'mermer-silim-cila',
    title: 'Mermer Silim & Cila',
    shortTitle: 'Mermer Silim & Cila',
    badge: 'Ayna Parlaklığı • Elmas Silim • Kristalize Cila',
    tagline: 'Otel Lobisi, Villa, Konut ve Ticari Zemin Restorasyonu',
    description:
      'Matlaşmış, çizilmiş, lekelenmiş veya kot farkı oluşmuş mermer, granit ve traverten zeminleri elmas pedli silim makineleri ve kristalize cila ile ayna parlaklığına geri kazandırıyoruz.',
    longDescription:
      'EYS Boya Mermercilik uzmanlığımızla otel lobileri, restoranlar, villalar, apartman girişleri ve banyo mermer yüzeylerinde kapsamlı mermer silim, honlama, dolgu ve kristalize cila hizmeti sunuyoruz. Doğal taşın dokusunu koruyarak çizikleri yok ediyor, lekelere karşı dirençli ve ayna gibi yansıyan yüzeyler teslim ediyoruz.',
    image: '/images/mermer-silim-cila.webp',
    highlights: [
      'Elmas abrasivlerle kademeli silim, çizik ve kot farkı giderme',
      'Doğal taşın gözeneklerini koruyan dolgu ve honlama işlemleri',
      'Kristalize cila ve parlatma ile uzun ömürlü ayna parlaklığı',
      'Otel lobisi, merdiven, banyo tezgahı, villa ve ticari zemin uygulamaları',
    ],
    applications: [
      'Otel Lobisi & Koridor Mermer Silimi',
      'Villa & Konut Zemin Parlatma ve Cila',
      'Traverten & Granit Yüzey Restorasyonu',
      'Mermer Merdiven & Banyo Tezgahı Cila',
    ],
    processSteps: [
      {
        title: 'Zemin Analizi & Kaba Silim',
        desc: 'Mermerdeki derin çizikler, lekeler ve kot farkları elmas disklerle dengelenir.',
      },
      {
        title: 'Dolgu & İnce Honlama',
        desc: 'Gözenek ve kılcal çatlaklar doğal taşa uygun dolgu ile kapatılıp honlanır.',
      },
      {
        title: 'Kristalize Cila & Parlatma',
        desc: 'Çok kademeli parlatma ve kristalize cila ile yüksek ayna parlaklığı kazandırılır.',
      },
      {
        title: 'Koruyucu Bakım & Teslimat',
        desc: 'Yüzey koruyucu uygulama sonrası zemin tertemiz şekilde teslim edilir.',
      },
    ],
    isConcept: true,
    seoTitle: 'Mermer Silim & Cila | Antalya Otel ve Villa Mermer Parlatma — EYS Restorasyon',
    seoDescription:
      'Antalya ve Türkiye genelinde otel, villa ve konutlar için profesyonel mermer silim, parlatma ve kristalize cila hizmetleri. EYS Boya Mermercilik.',
  },
};

export const INITIAL_SITE_DATA: SiteData = {
  settings: {
    brandName: 'EYS Restorasyon',
    slogan: 'Küvetlere ve mermer yüzeylere ilk günkü parlaklık.',
    whatsappNumber: '905519988189',
    phoneDisplay: '0551 998 81 89',
    email: 'eysboya@gmail.com',
    address: 'Varsak Menderes Mah. 6951 Sk. No: 7, Kepez / Antalya',
    companyLegalName:
      'EYS Boya Mermercilik Temizlik İnşaat Otelcilik Sanayi ve Ticaret Limited Şirketi',
    workingHours: 'Pazartesi – Cumartesi: 09:00 – 18:00',
    instagramUrl: 'https://www.instagram.com/eysaquapark/',
    instagramHandle: '@eysaquapark',
    facebookUrl: 'https://www.facebook.com/search/top?q=Eys%20Y%C3%BCzey%20Yenileme',
    facebookName: 'Eys Yüzey Yenileme',
    seoTitle: 'EYS Restorasyon | Küvet Boyama, Mastik Uygulama ve Mermer Silim Cila — Antalya',
    seoDescription:
      'EYS Restorasyon (EYS Boya Mermercilik Ltd. Şti.) — Kırmadan dökmeden yerinde küvet boyama, antibakteriyel mastik uygulaması ve profesyonel mermer silim cila hizmetleri.',
  },
  heroSlides: [
    {
      id: 'slide-1',
      titleLine1: 'Küvetlere ve yüzeylere',
      titleLine2: 'ilk günkü parlaklık.',
      subtitle: 'Kırmadan, dökmeden yerinde küvet boyama, mastik uygulaması ve mermer silim cila çözümleri.',
      image: '/images/hero-kuvet.webp',
      imageAlt: 'EYS Restorasyon yenilenmiş parlak beyaz küvet konsept görseli',
      ctaHref: '/hizmetler/kuvet-boyama',
      isConcept: true,
      status: 'published',
    },
    {
      id: 'slide-2',
      titleLine1: 'Su sızdırmaz,',
      titleLine2: 'kusursuz mastik.',
      subtitle: 'Küvet, duşakabin ve ıslak zeminlerde antibakteriyel ve küflenmeye dayanıklı mastik yenileme.',
      image: '/images/mastik-uygulama.webp',
      imageAlt: 'Profesyonel beyaz mastik uygulama detayı konsept görseli',
      ctaHref: '/hizmetler/mastik-uygulama',
      isConcept: true,
      status: 'published',
    },
    {
      id: 'slide-3',
      titleLine1: 'Mermer zeminlerde',
      titleLine2: 'ayna parlaklığı.',
      subtitle: 'Otel lobisi, villa ve konutlarda elmas silim, honlama ve kristalize mermer cila uygulaması.',
      image: '/images/mermer-silim-cila.webp',
      imageAlt: 'Otel lobisi mermer silim ve cila uygulaması konsept görseli',
      ctaHref: '/hizmetler/mermer-silim-cila',
      isConcept: true,
      status: 'published',
    },
  ],
  beforeAfterItems: [
    {
      id: 'ba-kuvet-1',
      title: 'Küvet Boyama & Yüzey Yenileme Öncesi / Sonrası',
      description:
        'Sararmış, matlaşmış ve çizilmiş küvetleri kırmadan, fayanslara zarar vermeden püskürtmeli boya sistemlerimizle ilk günkü parlaklığına kavuşturuyoruz.',
      beforeImage: '/images/kuvet-oncesi.webp',
      afterImage: '/images/kuvet-sonrasi.webp',
      isConcept: true,
      status: 'published',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Küvet boyama sırasında fayanslar kırılıyor mu?',
      answer:
        'Hayır. Küvet boyama işlemi tamamen yerinde, kırmadan ve dökmeden yapılır. Banyodaki fayanslar, tesisat ve çevredeki yüzeyler özenle maskelenerek korunur.',
    },
    {
      id: 'faq-2',
      question: 'Küvet boyama ne kadar sürer ve ne zaman kullanılabilir?',
      answer:
        'Yüzey hazırlığı, onarım ve püskürtmeli boya uygulaması genellikle aynı gün içinde tamamlanır. Boyanın tam sertleşmesi için önerilen kuruma süresi sonunda küvetiniz güvenle kullanıma hazır olur.',
    },
    {
      id: 'faq-3',
      question: 'Mastik uygulaması hangi alanlarda yapılıyor?',
      answer:
        'Küvet kenarları, duş tekneleri, duşakabin birleşimleri, lavabo ve mutfak/banyo tezgah kenarları ile ıslak zemin derzlerinde eski silikonlar sökülerek antibakteriyel mastik uygulaması yapıyoruz.',
    },
    {
      id: 'faq-4',
      question: 'Mermer silim ve cila hangi taş türlerine uygulanır?',
      answer:
        'Mermer, traverten, granit ve doğal taş zeminlerde, otel lobilerinde, merdiven basamaklarında, villa ve banyo yüzeylerinde kademeli elmas silim ve kristalize cila uygulanabilir.',
    },
    {
      id: 'faq-5',
      question: 'Otel ve toplu projeler için yerinde keşif ve fiyat alabilir miyim?',
      answer:
        'Evet. Antalya Kepez merkezimizden otel, tatil köyü, rezidans ve konut projeleri için keşif ve fiyatlandırma yapıyoruz. 0551 998 81 89 numaralı WhatsApp hattımızdan fotoğraf göndererek hızlı ön bilgi alabilirsiniz.',
    },
  ],
  quotes: [],
};
