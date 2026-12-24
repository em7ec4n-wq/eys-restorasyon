export type ServiceSlug =
  | 'kuvet-boyama'
  | 'mastik-uygulama'
  | 'mermer-silim-cila'
  | 'kompozit-panel-boyama';

export type PublishStatus = 'published' | 'draft';

export interface ServiceDetail {
  slug: ServiceSlug;
  number: string;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  video?: { src: string; poster: string; title: string };
  highlights: string[];
  applications: string[];
  processSteps: { title: string; desc: string }[];
  seoTitle: string;
  seoDescription: string;
}

export interface RealVideoItem {
  id: string;
  title: string;
  category:
    | 'Küvet Boyama'
    | 'Mastik Uygulama'
    | 'Mermer Silim & Cila'
    | 'Kompozit Panel Boyama';
  description: string;
  src: string;
  poster: string;
}

export interface RealGalleryPhoto {
  id: string;
  src: string;
  title: string;
  category:
    | 'Küvet & Jakuzi'
    | 'Mastik Uygulama'
    | 'Mermer Silim & Cila'
    | 'Kompozit Panel Boyama';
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
  faqs: FaqItem[];
  quotes: QuoteRequest[];
}

export const REAL_VIDEOS: RealVideoItem[] = [
  {
    id: 'vid-1',
    title: 'Püskürtmeli Küvet Boyama Uygulaması',
    category: 'Küvet Boyama',
    description: 'Banyo çevresi tamamen maskelenerek yerinde püskürtmeli parlak küvet kaplama işlemi.',
    src: '/media/videos/kuvet-puskurtme.mp4',
    poster: '/media/videos/kuvet-puskurtme.jpg',
  },
  {
    id: 'vid-2',
    title: 'Elmas Makine ile Mermer Silim',
    category: 'Mermer Silim & Cila',
    description: 'Matlaşmış mermer zeminlerde profesyonel silim makinesi ile çizik ve leke giderme.',
    src: '/media/videos/mermer-silim-makine.mp4',
    poster: '/media/videos/mermer-silim-makine.jpg',
  },
  {
    id: 'vid-3',
    title: 'Hassas Mastik & Silikon Çekimi',
    category: 'Mastik Uygulama',
    description: 'Sızdırmaz, düzgün ve antibakteriyel kenar mastiği uygulaması.',
    src: '/media/videos/mastik-uygulama.mp4',
    poster: '/media/videos/mastik-uygulama.jpg',
  },
  {
    id: 'vid-4',
    title: 'Otel Lobisi Mermer Parlatma Finali',
    category: 'Mermer Silim & Cila',
    description: 'Kristalize cila sonrası ayna parlaklığına kavuşan otel mermer zemini.',
    src: '/media/videos/otel-mermer-lobi.mp4',
    poster: '/media/videos/otel-mermer-lobi.jpg',
  },
  {
    id: 'vid-5',
    title: 'Banyo Ünitesi Maskeleme ve Mastik',
    category: 'Mastik Uygulama',
    description: 'Bantlama ile sıfır taşma sağlayan temiz banyo kenar mastiği işçiliği.',
    src: '/media/videos/mastik-maskeleme.mp4',
    poster: '/media/videos/mastik-maskeleme.jpg',
  },
  {
    id: 'vid-6',
    title: 'Yenilenmiş Duş Teknesi Final Kontrol',
    category: 'Küvet Boyama',
    description: 'Kırmadan boyanıp pürüzsüz hale getirilen duş teknesinin teslim öncesi görünümü.',
    src: '/media/videos/dus-teknesi-bitis.mp4',
    poster: '/media/videos/dus-teknesi-bitis.jpg',
  },
  {
    id: 'vid-7',
    title: 'Kompozit Panel Püskürtmeli Boyama',
    category: 'Kompozit Panel Boyama',
    description: 'Dış cephe alüminyum kompozit panellerde püskürtmeli boya sistemleriyle yenileme.',
    src: '/media/videos/kompozit-vid-7.mp4',
    poster: '/media/videos/kompozit-vid-7.jpg',
  },
  {
    id: 'vid-8',
    title: 'Otel Cephesi Kompozit Yenileme Finali',
    category: 'Kompozit Panel Boyama',
    description: 'Püskürtmeli cephe boyası sonrası modern ve tertemiz görünüme kavuşan otel dış cephesi.',
    src: '/media/videos/kompozit-vid-4.mp4',
    poster: '/media/videos/kompozit-vid-4.jpg',
  },
  {
    id: 'vid-9',
    title: 'Çok Katlı Bina Kompozit Boya Uygulaması',
    category: 'Kompozit Panel Boyama',
    description: 'İskele kurulumu ile çok katlı bina dış cephe kompozit panel boyama çalışması.',
    src: '/media/videos/kompozit-vid-6.mp4',
    poster: '/media/videos/kompozit-vid-6.jpg',
  },
];

export const REAL_GALLERY: RealGalleryPhoto[] = [
  { id: 'g-1', src: '/media/photos/kuvet-puskurtme-usta.jpg', title: 'Püskürtmeli Küvet Boyama İşçiliği', category: 'Küvet & Jakuzi' },
  { id: 'g-2', src: '/media/photos/kuvet-manzara.jpg', title: 'Otel Balkon Küveti Yenileme', category: 'Küvet & Jakuzi' },
  { id: 'g-3', src: '/media/photos/jakuzi-beyaz.jpg', title: 'Gömme Otel Jakuzisi Yenileme', category: 'Küvet & Jakuzi' },
  { id: 'g-4', src: '/media/photos/kuvet-terrace-work.jpg', title: 'Teras Jakuzi Restorasyon Çalışması', category: 'Küvet & Jakuzi' },
  { id: 'g-5', src: '/media/photos/jakuzi-bitmis.jpg', title: 'Parlak Beyaz Jakuzi Teslimatı', category: 'Küvet & Jakuzi' },
  { id: 'g-6', src: '/media/photos/lavabo-boyama.jpg', title: 'Çanak Lavabo Yüzey Boyama', category: 'Küvet & Jakuzi' },
  { id: 'g-7', src: '/media/photos/dus-teknesi-1.jpg', title: 'Duş Teknesi Kırmadan Yenileme', category: 'Küvet & Jakuzi' },
  { id: 'g-8', src: '/media/photos/kuvet-beyaz-1.jpg', title: 'Banyo Küveti Maskeleme ve Boya', category: 'Küvet & Jakuzi' },
  { id: 'g-9', src: '/media/photos/mastik-lavabo-tabanca.jpg', title: 'Mermer Tezgah & Lavabo Mastik Uygulaması', category: 'Mastik Uygulama' },
  { id: 'g-10', src: '/media/photos/mastik-banyo-bitmis.jpg', title: 'Banyo Mermer Tezgah Temiz Mastik', category: 'Mastik Uygulama' },
  { id: 'g-11', src: '/media/photos/mastik-dus-bitmis.jpg', title: 'Duş Teknesi Sızdırmaz Mastik Hattı', category: 'Mastik Uygulama' },
  { id: 'g-12', src: '/media/photos/mastik-bant.jpg', title: 'Hassas Maskeleme ile Mastik Hazırlığı', category: 'Mastik Uygulama' },
  { id: 'g-13', src: '/media/photos/mastik-oncesi-sonrasi-1.jpg', title: 'Banyo Kenar Mastiği Öncesi & Sonrası', category: 'Mastik Uygulama' },
  { id: 'g-14', src: '/media/photos/mastik-oncesi-sonrasi-2.jpg', title: 'Köşe Derz & Mastik Öncesi / Sonrası', category: 'Mastik Uygulama' },
  { id: 'g-15', src: '/media/photos/mermer-zemin-oncesi-sonrasi-1.jpg', title: 'Mermer Zemin Silim & Cila Öncesi / Sonrası', category: 'Mermer Silim & Cila' },
  { id: 'g-16', src: '/media/photos/mermer-tezgah-oncesi-sonrasi.jpg', title: 'Mermer Tezgah Ayna Parlatma', category: 'Mermer Silim & Cila' },
  { id: 'g-17', src: '/media/photos/mermer-lavabo-oncesi-sonrasi.jpg', title: 'Mermer Banyo Lavabo Silim & Cila', category: 'Mermer Silim & Cila' },
  { id: 'g-18', src: '/media/photos/mermer-zemin-oncesi-sonrasi-2.jpg', title: 'Koridor Mermer Parlatma Öncesi / Sonrası', category: 'Mermer Silim & Cila' },
  { id: 'g-19', src: '/media/photos/kompozit-1.jpg', title: 'Ticari Bina Kompozit Panel Boyama', category: 'Kompozit Panel Boyama' },
  { id: 'g-20', src: '/media/photos/kompozit-2.jpg', title: 'Dış Cephe Kompozit Yenileme', category: 'Kompozit Panel Boyama' },
  { id: 'g-21', src: '/media/photos/kompozit-3.jpg', title: 'Showroom Cephe Kompozit Boyama', category: 'Kompozit Panel Boyama' },
  { id: 'g-22', src: '/media/photos/kompozit-4.jpg', title: 'Endüstriyel Tesis Cephe Yenileme', category: 'Kompozit Panel Boyama' },
  { id: 'g-23', src: '/media/photos/kompozit-5.jpg', title: 'Kurumsal Bina Kompozit Panel Uygulaması', category: 'Kompozit Panel Boyama' },
];

export const SERVICES_META: Record<ServiceSlug, ServiceDetail> = {
  'kuvet-boyama': {
    slug: 'kuvet-boyama',
    number: '01',
    title: 'Küvet Boyama & Yenileme',
    shortTitle: 'Küvet Boyama',
    badge: 'Kırmadan • Dökmeden • Yerinde',
    tagline: 'Emaye, Akrilik, Döküm Küvet, Jakuzi & Duş Teknesi',
    description:
      'Sararmış, çizilmiş veya matlaşmış küvet, duş teknesi, jakuzi ve lavaboları kırmadan, fayanslara zarar vermeden püskürtmeli boya sistemleriyle ilk günkü parlaklığına kavuşturuyoruz.',
    longDescription:
      'EYS Restorasyon olarak otel, tatil köyü, villa ve konut banyolarındaki yıpranmış küvet ve jakuzileri kırım-döküm maliyeti çıkarmadan yerinde yeniliyoruz. Çevre alanlar eksiksiz maskelenir, çizik ve deformasyonlar onarılır, çok katmanlı püskürtmeli kaplama ile porselen parlaklığında sonuç elde edilir.',
    image: '/media/photos/kuvet-puskurtme-usta.jpg',
    gallery: [
      '/media/photos/kuvet-puskurtme-usta.jpg',
      '/media/photos/kuvet-manzara.jpg',
      '/media/photos/jakuzi-beyaz.jpg',
      '/media/photos/jakuzi-bitmis.jpg',
      '/media/photos/lavabo-boyama.jpg',
      '/media/photos/dus-teknesi-1.jpg',
    ],
    video: {
      src: '/media/videos/kuvet-puskurtme.mp4',
      poster: '/media/videos/kuvet-puskurtme.jpg',
      title: 'Sahadan Gerçek Püskürtmeli Küvet Boyama Videosu',
    },
    highlights: [
      'Fayans kırmadan ve banyoda moloz çıkarmadan yerinde uygulama',
      'Emaye, döküm, akrilik küvet, duş teknesi, jakuzi ve lavabo yenileme',
      'Püskürtmeli boya teknolojisi ile pürüzsüz, parlak ve uzun ömürlü yüzey',
      'Otel ve toplu oda projelerinde planlı, temiz ve hızlı teslimat',
    ],
    applications: [
      'Akrilik & Fiberglas Küvet Boyama',
      'Otel Balkon & Teras Jakuzi Yenileme',
      'Duş Teknesi & Çanak Lavabo Boyama',
      'Emaye & Döküm Küvet Restorasyonu',
    ],
    processSteps: [
      { title: 'Maskeleme & Temizlik', desc: 'Fayanslar, camlar ve bataryalar tamamen maskelenip yüzey kireçten arındırılır.' },
      { title: 'Çizik & Dolgu Onarımı', desc: 'Kılcal çatlaklar, pas izleri ve darbe deformasyonları pürüzsüzleştirilir.' },
      { title: 'Püskürtmeli Kaplama', desc: 'Özel astar sonrası çok katmanlı parlak püskürtmeli boya uygulanır.' },
      { title: 'Kontrol & Teslimat', desc: 'Maskeler sökülür, yüzey kontrol edilerek banyo tertemiz teslim edilir.' },
    ],
    seoTitle: 'Küvet Boyama & Yenileme | EYS Restorasyon Antalya',
    seoDescription:
      'Kırmadan, dökmeden yerinde profesyonel küvet boyama, jakuzi ve duş teknesi yenileme. Gerçek saha fotoğrafları ve videoları — EYS Restorasyon.',
  },
  'mastik-uygulama': {
    slug: 'mastik-uygulama',
    number: '02',
    title: 'Mastik Uygulama',
    shortTitle: 'Mastik Uygulama',
    badge: 'Su Yalıtımlı • Antibakteriyel • Jilet Gibi Hatlar',
    tagline: 'Küvet Kenarı, Duşakabin, Lavabo & Islak Zemin İzolasyonu',
    description:
      'Kararmış, küflenmiş veya açılmış eski silikonları tamamen temizleyip küvet, duşakabin, lavabo ve mermer birleşimlerine hassas bantlama ile antibakteriyel mastik uyguluyoruz.',
    longDescription:
      'Banyo ve otel odalarında su sızıntısının ve kararmanın ana nedeni yıpranmış silikonlardır. EYS Restorasyon olarak eski silikonu yüzeye zarar vermeden söküyor, profesyonel maskeleme bandı kullanarak sıfır taşma ile düz, estetik ve suya tam dayanıklı mastik çekiyoruz.',
    image: '/media/photos/mastik-lavabo-tabanca.jpg',
    gallery: [
      '/media/photos/mastik-lavabo-tabanca.jpg',
      '/media/photos/mastik-banyo-bitmis.jpg',
      '/media/photos/mastik-dus-bitmis.jpg',
      '/media/photos/mastik-bant.jpg',
      '/media/photos/mastik-oncesi-sonrasi-1.jpg',
      '/media/photos/mastik-oncesi-sonrasi-2.jpg',
    ],
    video: {
      src: '/media/videos/mastik-uygulama.mp4',
      poster: '/media/videos/mastik-uygulama.jpg',
      title: 'Gerçek Hassas Mastik Çekim Videosu',
    },
    highlights: [
      'Kararmış ve küflenmiş eski silikonların yüzeyi çizmeden tamamen sökülmesi',
      'Bantlama tekniği ile sıfır taşma ve jilet gibi keskin birleşim hatları',
      'Küf ve bakteri oluşumuna dirençli, suya tam dayanıklı antibakteriyel mastik',
      'Otel odaları, villalar ve konut banyolarında hızlı ve temiz işçilik',
    ],
    applications: [
      'Küvet & Duş Teknesi Kenar Mastiği',
      'Duşakabin & Cam Birleşim İzolasyonu',
      'Mermer Tezgah & Lavabo Kenar Mastiği',
      'Otel Banyosu Toplu Mastik Yenileme',
    ],
    processSteps: [
      { title: 'Eski Silikon Sökümü', desc: 'Yıpranmış ve kararmış silikonlar tamamen temizlenir.' },
      { title: 'Kurutma & Maskeleme', desc: 'Birleşim hatları kurutulup paralel maskeleme bantları çekilir.' },
      { title: 'Antibakteriyel Mastik', desc: 'Elastik ve su yalıtımlı profesyonel mastik kesintisiz uygulanır.' },
      { title: 'Keskin Bitiş & Kontrol', desc: 'Bantlar alınarak pürüzsüz, sızdırmaz kenar hattı teslim edilir.' },
    ],
    seoTitle: 'Mastik Uygulama | Küvet & Banyo Silikon Yenileme — EYS Restorasyon',
    seoDescription:
      'Küvet kenarı, duşakabin, mermer tezgah ve otel banyoları için bantlamalı profesyonel mastik uygulaması. EYS Restorasyon Antalya.',
  },
  'mermer-silim-cila': {
    slug: 'mermer-silim-cila',
    number: '03',
    title: 'Mermer Silim & Cila',
    shortTitle: 'Mermer Silim & Cila',
    badge: 'Elmas Silim • Kristalize Cila • Ayna Parlaklığı',
    tagline: 'Otel Lobisi, Villa, Mermer Tezgah ve Doğal Taş Restorasyonu',
    description:
      'Matlaşmış, çizilmiş, lekelenmiş veya kot farkı oluşmuş mermer zeminleri ve tezgahları elmas pedli silim makineleri ve kristalize cila ile ayna parlaklığına kavuşturuyoruz.',
    longDescription:
      'EYS Boya Mermercilik uzmanlığımızla otel lobileri, koridorlar, villalar, banyo mermer tezgahları ve merdiven basamaklarında kademeli elmas silim, dolgu, honlama ve kristalize cila uyguluyoruz. Doğal taşın damar yapısını ortaya çıkararak ayna gibi yansıyan uzun ömürlü yüzeyler teslim ediyoruz.',
    image: '/media/photos/mermer-zemin-oncesi-sonrasi-1.jpg',
    gallery: [
      '/media/photos/mermer-zemin-oncesi-sonrasi-1.jpg',
      '/media/photos/mermer-tezgah-oncesi-sonrasi.jpg',
      '/media/photos/mermer-lavabo-oncesi-sonrasi.jpg',
      '/media/photos/mermer-zemin-oncesi-sonrasi-2.jpg',
    ],
    video: {
      src: '/media/videos/mermer-silim-makine.mp4',
      poster: '/media/videos/mermer-silim-makine.jpg',
      title: 'Elmas Makine ile Gerçek Mermer Silim Videosu',
    },
    highlights: [
      'Elmas abrasivlerle kademeli silim, çizik ve kot farkı giderme',
      'Doğal taşın gözeneklerini koruyan dolgu ve ince honlama',
      'Kristalize cila ile yüksek yansımalı ayna parlaklığı',
      'Otel lobisi, banyo tezgahı, villa ve ticari zemin uygulamaları',
    ],
    applications: [
      'Otel Lobisi & Koridor Mermer Silimi',
      'Banyo Mermer Tezgah & Lavabo Parlatma',
      'Villa & Konut Doğal Taş Zemin Cila',
      'Traverten & Granit Yüzey Yenileme',
    ],
    processSteps: [
      { title: 'Kaba Elmas Silim', desc: 'Derin çizikler, lekeler ve kot farkları elmas disklerle dengelenir.' },
      { title: 'Dolgu & Honlama', desc: 'Kılcal çatlak ve gözenekler doğal taşa uygun dolgu ile kapatılır.' },
      { title: 'Kristalize Parlatma', desc: 'Çok kademeli silim ve kristalize cila ile ayna parlaklığı kazandırılır.' },
      { title: 'Koruma & Teslimat', desc: 'Leke direncini artıran koruyucu sonrası zemin temiz teslim edilir.' },
    ],
    seoTitle: 'Mermer Silim & Cila | Antalya Otel ve Villa Mermer Parlatma — EYS Restorasyon',
    seoDescription:
      'Antalya ve Türkiye genelinde otel lobisi, villa ve konutlar için elmas mermer silim ve kristalize cila. Gerçek uygulama videoları — EYS Restorasyon.',
  },
  'kompozit-panel-boyama': {
    slug: 'kompozit-panel-boyama',
    number: '04',
    title: 'Kompozit Panel Boyama',
    shortTitle: 'Kompozit Panel Boyama',
    badge: 'Püskürtmeli Boya Sistemleri • Dış Cephe Yenileme',
    tagline: 'Bina, Otel, Fabrika & Showroom Kompozit Cephe Boyama',
    description:
      'Güneşten solmuş, matlaşmış veya kurumsal rengi değişecek alüminyum kompozit panelleri sökmeden, yüksek tutunmalı püskürtmeli boya sistemleriyle ilk günkü gibi yeniliyoruz.',
    longDescription:
      'Püskürtmeli boya sistemleri uzmanlığımızla otel dış cepheleri, showroomlar, ticari binalar ve sanayi tesislerindeki kompozit panelleri yüksek söküm-montaj maliyetlerine gerek kalmadan yerinde boyuyoruz. Boyanabilir her yüzeyde UV dayanımlı, homojen ve uzun ömürlü sonuçlar teslim ediyoruz.',
    image: '/media/photos/kompozit-2.jpg',
    gallery: [
      '/media/photos/kompozit-1.jpg',
      '/media/photos/kompozit-2.jpg',
      '/media/photos/kompozit-3.jpg',
      '/media/photos/kompozit-4.jpg',
      '/media/photos/kompozit-5.jpg',
      '/media/videos/kompozit-vid-7.jpg',
    ],
    video: {
      src: '/media/videos/kompozit-vid-7.mp4',
      poster: '/media/videos/kompozit-vid-7.jpg',
      title: 'Dış Cephe Kompozit Panel Püskürtmeli Boyama Videosu',
    },
    highlights: [
      'Kompozit panelleri sökmeden, yerinde püskürtmeli boya ile ekonomik yenileme',
      'Güneş (UV) ve dış hava koşullarına dayanıklı profesyonel cephe boya sistemleri',
      'Kurumsal renk değişimi, otel, plaza, fabrika ve showroom cephe uygulamaları',
      'İskele ve tam maskeleme ile cam ve doğramalara zarar vermeden temiz işçilik',
    ],
    applications: [
      'Otel & Plaza Dış Cephe Kompozit Boyama',
      'Showroom & Mağaza Cephe Renk Değişimi',
      'Fabrika & Sanayi Tesisi Panel Yenileme',
      'Boyanabilir Her Yüzeyde Püskürtmeli Uygulama',
    ],
    processSteps: [
      { title: 'Cephe Analizi & Maskeleme', desc: 'Cam, doğrama ve çevre yüzeyler özenle maskelenir.' },
      { title: 'Yüzey Temizliği & Matlaştırma', desc: 'Kompozit paneller yağ, toz ve oksidasyondan arındırılır.' },
      { title: 'Astar & Püskürtmeli Boya', desc: 'Yüksek tutunmalı astar ve UV dayanımlı püskürtmeli son kat uygulanır.' },
      { title: 'Kalite Kontrol & Teslimat', desc: 'Homojen parlaklık ve renk kontrolü sonrası cephe teslim edilir.' },
    ],
    seoTitle: 'Kompozit Panel Boyama | Püskürtmeli Boya Sistemleri — EYS Restorasyon',
    seoDescription:
      'Otel, showroom, fabrika ve bina dış cephe kompozit panel boyama. Püskürtmeli boya sistemleri ile boyanabilir her yüzeyde profesyonel uygulama — EYS Restorasyon.',
  },
};

export const INITIAL_SITE_DATA: SiteData = {
  settings: {
    brandName: 'EYS Restorasyon',
    slogan: 'Püskürtmeli Boya Sistemleri — Boyanabilir her yüzeyde profesyonel uygulama hizmetleri.',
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
    seoTitle: 'EYS Restorasyon | Küvet Boyama, Mastik Uygulama & Mermer Silim Cila',
    seoDescription:
      'EYS Restorasyon (EYS Boya Mermercilik Ltd. Şti.) — Gerçek uygulama fotoğraf ve videolarıyla küvet boyama, mastik uygulama ve mermer silim cila.',
  },
  faqs: [
    {
      id: 'faq-1',
      question: 'Küvet boyama sırasında fayanslar kırılıyor mu?',
      answer:
        'Hayır. Uygulama tamamen yerinde, kırmadan ve dökmeden yapılır. Gerçek saha fotoğraflarımızda gördüğünüz gibi fayans, cam ve tüm çevre yüzeyler özel örtü ve bantlarla eksiksiz maskelenir.',
    },
    {
      id: 'faq-2',
      question: 'Mastik uygulaması hangi alanlarda yapılıyor?',
      answer:
        'Küvet kenarları, duş tekneleri, duşakabin birleşimleri, mermer banyo tezgahları ve ıslak zemin köşelerinde eski kararmış silikonlar sökülerek bantlama tekniğiyle antibakteriyel mastik çekilir.',
    },
    {
      id: 'faq-3',
      question: 'Mermer silim ve cila sonrası parlaklık kalıcı mı?',
      answer:
        'Yüzey sadece yüzeysel parlatıcıyla değil, elmas silim makineleriyle kademeli olarak silinip kristalize cila ile güçlendirilir. Doğru temizlik ürünleriyle uzun yıllar ayna parlaklığını korur.',
    },
    {
      id: 'faq-4',
      question: 'Otel ve toplu oda projelerinde hizmet veriyor musunuz?',
      answer:
        'Evet. Antalya merkezli ekibimizle otel, tatil köyü, rezidans ve villalarda toplu küvet/jakuzi yenileme, banyo mastiği ve lobi mermer silimi yapıyoruz.',
    },
    {
      id: 'faq-5',
      question: 'Fiyat öğrenmek için ne yapmalıyım?',
      answer:
        'Küvetinizin, mastik yapılacak alanın veya mermer zemininizin birkaç fotoğrafını 0551 998 81 89 numaralı WhatsApp hattımıza göndermeniz yeterli; aynı gün net bilgi veriyoruz.',
    },
  ],
  quotes: [],
};
