export const salonInfo = {
  name: "BEYZADE",
  fullName: "Beyzade Nikah ve Balo Salonu",
  subtitle: "Nikah, Balo & Davet Salonları",
  tagline: "Ankara Mamak'ta Özel Davetlerinizin Zarif ve Görkemli Adresi",
  address: "General Zeki Doğan Mah. Natoyolu Cad. No: 8, 06630 Mamak / Ankara",
  locationHint: "İş Bankası Mamak Şubesi Yanı",
  phonePrimary: "0549 389 08 00",
  phoneLandline1: "0312 389 08 00",
  phoneLandline2: "0312 963 33 40",
  phoneLandline3: "0312 963 36 80",
  whatsappNumber: "905493890800",
  email: "info@beyzadedavet.com",
  instagramUrl: "https://www.instagram.com/",
  instagramHandle: "@beyzadedugunsalonu",
  workingHours: "Haftanın 7 Günü 09:00 – 24:00 (Müzik & Servis 23:00'e kadar)",
  mapsUrl: "https://maps.app.goo.gl/SW38xfvUoaPdQTpe7",
  dugunComUrl: "https://dugun.com/dugun-salonlari/ankara/beyzade-nikah-ve-balo-salonu",
  embedMapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.820737148571!2d32.9012208!3d39.9230277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d351de7489e977%3A0x607fd7268e16d768!2sWedding%20Halls%20Beyzade!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str",
  capacityRange: "250 – 750 Kişilik",
  specialOffer: {
    title: "Erken Rezervasyon Özel Fırsatı",
    description: "Hafta içi 200 kişilik kokteyl menü %25 indirimle sadece 60.000 TL!",
    price: "60.000 TL"
  },
  trustPillars: [
    { value: "250 – 750", unit: "Kişi", label: "Davetli Kapasitesi", desc: "Gold, Platin ve Safir olmak üzere 3 bağımsız kapalı salon" },
    { value: "%100", unit: "Ferah", label: "Kolonsuz Yüksek Tavan", desc: "Tüm masalardan sahneye kesintisiz ve ferah görüş açısı" },
    { value: "Gurme", unit: "Mutfak", label: "Yemekli & Kokteyl", desc: "Usta şeflerden zengin menüler ve önceden menü tadımı" },
    { value: "Merkezi", unit: "Ulaşım", label: "Natoyolu Konumu", desc: "Mamak İş Bankası yanı, kolay toplu taşıma ve rahat otopark" },
    { value: "15+", unit: "Yıl", label: "Organizasyon Deneyimi", desc: "2500'den fazla çiftin güvenle tercih ettiği köklü işletme" }
  ]
};

export const hallsData = [
  {
    id: "gold-salon",
    title: "Gold Balo Salonu",
    capacity: "400 – 750 Kişi",
    isFeatured: true,
    badge: "En Büyük Salon (Gold)",
    priceStarting: "Hafta içi 100.000 TL / Hafta sonu 150.000 TL'den",
    description: "Beyzade'nin en geniş kapasiteli ana balo salonudur. Yüksek tavanlı, tamamen kolonsuz yapısı, kristal avizeleri ve geniş dans pistiyle büyük düğün ve gala davetlerine ev sahipliği yapar.",
    suitableFor: ["Büyük Düğünler", "Yemekli Gala", "Geniş Katılımlı Nikah", "Mezuniyet"],
    features: [
      "Yemekli: 400 – 650 Kişi | Kokteyl: 400 – 750 Kişi",
      "Tamamen Kolonsuz & Yüksek Tavanlı Ferah Mimari",
      "Geniş LED Aydınlatmalı Dans Pisti & Akustik Sahne",
      "Profesyonel Ses, Robotik Işık & Lazer Sistemleri",
      "VIP Gelin & Damat Hazırlık Odası"
    ],
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_8KqkSYA4.jpg"
  },
  {
    id: "platin-salon",
    title: "Platin Davet Salonu",
    capacity: "300 – 600 Kişi",
    isFeatured: false,
    badge: "Platin Salon",
    priceStarting: "Hafta içi 50.000 TL / Hafta sonu 70.000 TL'den",
    description: "Sıcak şampanya ve kristal detaylarıyla dekore edilmiş; orta ölçekli yemekli düğünler, nikah törenleri ve nişan organizasyonları için zarif ve ferah bir salon.",
    suitableFor: ["Nikah Merasimi", "Nişan & Söz", "Orta Ölçekli Düğün", "Sünnet"],
    features: [
      "Yemekli: 300 – 550 Kişi | Kokteyl: 300 – 600 Kişi",
      "Özel Nikah Kürsüsü & Çiçekli Arka Fon",
      "Kristal Şamdanlar & Aynalı Supla Tasarımı",
      "Profesyonel Canlı Müzik & DJ Sistemi"
    ],
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_ykRZQDTn.jpg"
  },
  {
    id: "safir-salon",
    title: "Safir Butik & Kına Salonu",
    capacity: "250 – 500 Kişi",
    isFeatured: false,
    badge: "Safir Salon",
    priceStarting: "Özel Paket Fiyatlarıyla",
    description: "Geleneksel motiflerin modern lüksle buluştuğu; kına geceleri, bekarlığa veda, nişan ve butik aile kutlamaları için özel kına tahtı ve ışıklandırmaya sahip özel davet salonu.",
    suitableFor: ["Kına Gecesi", "Bekarlığa Veda", "Butik Nişan", "Özel Davet"],
    features: [
      "Yemekli: 250 – 450 Kişi | Kokteyl: 250 – 500 Kişi",
      "Özel Tasarım Lüks Kına Tahtı & Cibinlik Dekoru",
      "Nedime Gösteri Alanı & Sis / Volkan Şovları",
      "Özel Konsept Masa Süslemesi & İkram Servisi"
    ],
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_tybV9VaW.jpg"
  }
];

export const servicesData = [
  {
    id: "dugun",
    title: "Düğün Organizasyonu",
    subtitle: "Eksiksiz Bir Başlangıç",
    benefit: "Karşılama hostesinden 4K video çekimine, zengin menülerden orkestra performansına kadar her detayı sizin yerinize koordine ediyoruz. Siz sadece anın tadını çıkarın.",
    features: ["Yemekli & Kokteyl Menü Seçenekleri", "Geniş Kolonsuz Dans Pisti", "4K Video & Fotoğraf Prodüksiyon", "VIP Gelin & Damat Süiti"]
  },
  {
    id: "kina",
    title: "Kına Gecesi & Bekarlığa Veda",
    subtitle: "Görkemli & Masalsı Bir Gece",
    benefit: "Özel tasarım kına tahtı, tefli nedime karşılama şovu, davul gösterisi ve kadın DJ eşliğinde kusursuz ve eğlence dolu bir kına merasimi yaşayın.",
    features: ["Lüks Kına Tahtı & Cibinlik", "Nedime Ekibi & Tefli Gösteri", "Kına Kaftanı & Hediyelikler", "Bordo / Altın Temalı Konsept"]
  },
  {
    id: "nikah",
    title: "Nikah Merasimi & Kokteyl",
    subtitle: "Sade, Şık ve Prestijli",
    benefit: "Özel nikah kürsüsü, canlı çiçek arka fonu ve zarif kokteyl ikramları eşliğinde sevdiklerinizle birlikte unutulmaz bir resmi nikah töreni gerçekleştirin.",
    features: ["Özel Tasarım Nikah Kürsüsü", "Canlı Çiçek Arka Fon Dekoru", "Şık Kokteyl Bistro Masaları", "Kişiye Özel Meşrubat & İkram Servisi"]
  },
  {
    id: "nisan",
    title: "Nişan & Söz Töreni",
    subtitle: "Aile Arasında Şık Kutlama",
    benefit: "Yüzük merasiminden şık masa düzenine kadar samimi ve seçkin bir atmosferde, en mutlu aile gününüzü kusursuz kılın.",
    features: ["Nişan Masası & Tag Süslemesi", "Özel Nişan Pastası", "Kristal Şamdan & Supla Tasarımı", "Akustik Müzik & Ses Sistemi"]
  },
  {
    id: "ozel-davet",
    title: "Sünnet & Kurumsal Davetler",
    subtitle: "Prestijli Toplantı ve Kutlamalar",
    benefit: "Sünnet düğünleri, mezuniyet baloları, şirket yemekleri ve bayi toplantıları için profesyonel sahne, teknik altyapı ve usta aşçılardan ikramlar.",
    features: ["Geniş Sahne & Kürsü Düzeni", "Yemekli Gala / Açık Büfe Menü", "Barkovizyon & Işık Gösterisi", "Vale & Rahat Park İmkânı"]
  }
];

export const whyBeyzadeFeatures = [
  {
    number: "01",
    title: "Kolonsuz & Yüksek Tavanlı Mimari",
    description: "Salonların hiçbir noktasında görüşü engelleyen kolon bulunmaz; tüm misafirler sahneyi ve dans pistini kesintisiz izler."
  },
  {
    number: "02",
    title: "Usta Şeflerden Gurme Menüler",
    description: "Kırmızı et, beyaz et, zengin ordövr ve taze düğün pastası seçenekleri. Düğün öncesi menü tadımı imkanı."
  },
  {
    number: "03",
    title: "4K Video & Fotoğraf Prodüksiyon",
    description: "Profesyonel çekim ekibi, Jimmy Jib, düğün klibi ve tüm gece kesintisiz yüksek çözünürlüklü kayıt."
  },
  {
    number: "04",
    title: "Akustik Ses, Işık & Orkestra",
    description: "Salona özel tasarlanmış akustik ses düzeni, profesyonel orkestra, kadın/erkek DJ ve robotik ışık şovları."
  },
  {
    number: "05",
    title: "VIP Gelin & Damat Hazırlık Süiti",
    description: "Giriş öncesi dinlenebileceğiniz, makyaj masalı, özel ikramların sunulduğu konforlu ve ferah hazırlık odası."
  },
  {
    number: "06",
    title: "Merkezi Konum & Kolay Ulaşım",
    description: "Mamak Natoyolu Caddesi üzerinde İş Bankası yanında kolay ulaşılabilir konum ve rahat park imkanı."
  }
];

export const packagesData = [
  {
    name: "Yemekli Düğün Paketi (Beyaz Et)",
    popular: true,
    tag: "En Çok Tercih Edilen",
    priceWeekday: "100.000 TL'den başlayan",
    priceWeekend: "150.000 TL'den başlayan",
    description: "Davetlilerinize eksiksiz bir akşam yemeği ve unutulmaz bir düğün şöleni sunmak isteyenler için zengin menülü ana paket.",
    items: [
      "Zengin Türk Meze & Ordövr Tabağı (6 Çeşit)",
      "Sıcak Ara Sıcak (Paçanga / Avcı Böreği)",
      "Ana Yemek (Fırında Soslu Tavuk Sote / Rosto)",
      "Tereyağlı Pirinç Pilavı & Mevsim Salata",
      "Özel 7 Katlı Düğün Pastası & Meyve Tabağı",
      "Sınırsız Meşrubat ve İçecek Servisi",
      "Orkestra, Solist & DJ Performansı",
      "4K Video Çekimi & Aile Düğün Albümü",
      "Volkan, Sis ve Lazer Giriş Seremonisi"
    ]
  },
  {
    name: "Kokteyl & İkram Paketi",
    popular: false,
    tag: "Zarif & Dinamik",
    priceWeekday: "50.000 TL'den başlayan",
    priceWeekend: "70.000 TL'den başlayan",
    description: "Hafif atıştırmalıklar, şık kokteyl masaları ve akıcı bir eğlence arayan çiftlerimiz için bütçe dostu ideal paket.",
    items: [
      "Tatlı & Tuzlu Taze Kuru Pasta Çeşitleri",
      "Lüks Karışık Kuruyemiş Tabağı",
      "Görkemli Düğün Pastası Kesim Merasimi",
      "Kişiye Özel Meşrubat ve İçecek Servisi",
      "Masa & Sandalye Konsept Giydirme",
      "Profesyonel Ses, Sahne & Işık Düzeni",
      "Fotoğraf & Video Çekim Hizmeti",
      "Gelin Odası Özel İkram Tepsisi"
    ]
  },
  {
    name: "Özel Kına & Nişan Paketi",
    popular: false,
    tag: "Geleneksel & Konsept",
    priceWeekday: "Özel Fiyat Teklifi",
    priceWeekend: "Özel Fiyat Teklifi",
    description: "Kına geceniz ve nişan töreniniz için baştan sona düşünülmüş konsept süslemeler, kaftan ve şovlar.",
    items: [
      "Lüks Kına Tahtı ve Özel Cibinlik Dekoru",
      "Nedime Karşılama Ekibi & Tefli Giriş Gösterisi",
      "Gelin Kaftanı & Damat Yelek/Fes Takımı",
      "Davul Şov ve Görsel Sis / Işık Efektleri",
      "Kına Tepsisi, Mumlar ve Hediyelikler",
      "Kına Çerezi ve Özel İkram Menüsü",
      "Kadın DJ & Özel Müzik Listesi",
      "Özel Anı Fotoğraf Köşesi (Photo Booth)"
    ]
  }
];

export const galleryCategories = [
  { id: 'all', label: 'Tümü' },
  { id: 'salon', label: 'Salon' },
  { id: 'dugun', label: 'Düğün' },
  { id: 'kina', label: 'Kına' },
  { id: 'nisan', label: 'Nişan & Nikah' },
  { id: 'dekor', label: 'Masa Düzeni' },
  { id: 'sahne', label: 'Sahne & Şov' }
];

export const galleryData = [
  {
    category: "salon",
    title: "Gold Balo Salonu Kristal Avizeli Genel Görünüm",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_8KqkSYA4.jpg",
    aspect: "landscape"
  },
  {
    category: "dekor",
    title: "Masa & Kristal Şamdan Düzenlemesi",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_R5G3b5H3.jpg",
    aspect: "portrait"
  },
  {
    category: "sahne",
    title: "Geniş Dans Pisti & Akustik Sahne",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_rR4bFf1U.jpg",
    aspect: "landscape"
  },
  {
    category: "kina",
    title: "Özel Tasarım Lüks Kına Tahtı & Aydınlatma",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_tybV9VaW.jpg",
    aspect: "portrait"
  },
  {
    category: "nisan",
    title: "Nikah Kürsüsü & Canlı Çiçek Fon Tasarımı",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_uH6bXpzJ.jpg",
    aspect: "landscape"
  },
  {
    category: "dekor",
    title: "Gelin Yolu & Işıklı Yürüyüş Yolu",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_Ro1WfHJ5.jpg",
    aspect: "landscape"
  },
  {
    category: "dugun",
    title: "İlk Dans & Sis Efekti Gösterisi",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_p0fLaW5G.jpeg",
    aspect: "portrait"
  },
  {
    category: "salon",
    title: "Platin Davet Salonu Masa Düzeni",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_ykRZQDTn.jpg",
    aspect: "landscape"
  },
  {
    category: "dugun",
    title: "Düğün Pastası Kesim Merasimi",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_flDNbAOW.jpeg",
    aspect: "landscape"
  },
  {
    category: "sahne",
    title: "Sahne Işıklandırma & Görsel Şov",
    image: "https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_mIMhSxsJ.jpg",
    aspect: "landscape"
  }
];

export const googleReviewsData = {
  rating: 5.0,
  totalReviews: "11+ Onaylı Değerlendirme",
  sourceName: "Düğün.com & Google Onaylı Çift Yorumları",
  sourceUrl: "https://dugun.com/dugun-salonlari/ankara/beyzade-nikah-ve-balo-salonu",
  reviews: [
    {
      author: "Ayşenur & Mert",
      event: "Düğün Organizasyonu",
      date: "Nisan 2026",
      rating: 5,
      text: "Özellikle belirtmek isterim hizmet gerçekten kaliteli ve hoştu. Buradan işletmeci ve diğer görevli arkadaşlara teşekkür ederiz. Aynı zamanda fotoğraf hizmeti yapan arkadaşlar da işlerini profesyonelce tamamladı."
    },
    {
      author: "Çiğdem & Alican",
      event: "Kına Organizasyonu & Düğün",
      date: "Mart 2026",
      rating: 5,
      text: "Tüm süreci başından sonuna kadar Beyzade Düğün Salonu ekibiyle harika geçirdik. Kına organizasyonu, DJ, garsonlar, kameraman ve tüm ekip mükemmeldi, özel isteklerimizi eksiksiz karşıladılar. Çok eğlendik!"
    },
    {
      author: "Merve & Kerem",
      event: "Düğün Merasimi (Gold Salon)",
      date: "Mart 2026",
      rating: 5,
      text: "Düğünümüz Gold Salonda oldu ve çok memnun kaldık. İlgi, servis hızı ve atmosfer kusursuzdu. Herkese tavsiye ederiz, teşekkürler Beyzade ailesi!"
    }
  ]
};

export const faqData = [
  {
    q: "Beyzade Düğün Salonu bünyesinde kaç kişilik organizasyonlar yapılabilir?",
    a: "Beyzade Nikah ve Balo Salonu bünyesinde 250 kişiden 750 kişiye kadar farklı davet büyüklüklerine uygun 3 bağımsız salonumuz bulunmaktadır: Gold Balo Salonu (400-750 Kişi), Platin Davet Salonu (300-600 Kişi) ve Safir Butik Salon (250-500 Kişi)."
  },
  {
    q: "Düğün paketlerine neler dahildir?",
    a: "Paketlerimizde salon tahsisi, masa ve sandalye konsept giydirme, yemek veya kokteyl menü servisi, sınırsız meşrubat, çok katlı düğün pastası, profesyonel orkestra & DJ, ses ve ışık sistemleri, 4K video kaydı ve fotoğraf albüm hizmeti yer almaktadır."
  },
  {
    q: "Yemekli organizasyon var mı ve menü tadımı yapabiliyor muyuz?",
    a: "Evet. Usta şeflerimizin hazırladığı beyaz et (soslu piliç sote/rosto) ve kırmızı et alternatifli zengin menülerimiz bulunmaktadır. Düğün öncesinde çiftlerimizi davet ederek menü tadımı yaptırıyor, damak zevklerine göre düzenleme imkanı tanıyoruz."
  },
  {
    q: "Mekanın otopark ve ulaşım durumu nasıldır?",
    a: "Mekanımız Ankara Mamak Natoyolu Caddesi üzerinde, İş Bankası Mamak Şubesi'nin hemen bitişiğinde yer almaktadır. Hem toplu taşıma hem özel araçla ulaşımı son derece kolaydır; misafirlerimiz için otopark alanı mevcuttur."
  },
  {
    q: "Tarih uygunluğunu ve 2026 fiyatlarını nasıl öğrenebilirim?",
    a: "Sitemizdeki 'Tarih Uygunluğunu Sor' butonuna tıklayarak veya doğrudan 0549 389 08 00 WhatsApp hattımızdan bizimle iletişime geçerek düşündüğünüz tarihin müsaitliğini ve size özel fiyat teklifini anında öğrenebilirsiniz."
  },
  {
    q: "Kına, nişan ve nikah organizasyonları da yapılıyor mu?",
    a: "Evet. Düğünün yanı sıra Safir ve Platin salonlarımızda kına tahtı, nedime gösterisi ve konsept süslemeler eşliğinde kına gecesi, nişan töreni, nikah ve sünnet düğünleri eksiksiz olarak gerçekleştirilmektedir."
  },
  {
    q: "Salonları yerinde görmek için randevu gerekiyor mu?",
    a: "Haftanın 7 günü 09:00 - 24:00 saatleri arasında salonlarımızı ziyaret edebilirsiniz. Ancak yetkilimizin size özel zaman ayırması ve kahve eşliğinde detayları sunabilmesi için gelmeden önce WhatsApp veya telefonla kısa bir randevu oluşturmanızı öneririz."
  }
];
