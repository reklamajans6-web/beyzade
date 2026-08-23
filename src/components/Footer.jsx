import React from 'react';
import { MapPin, Phone, MessageCircle, Instagram, ArrowRight } from 'lucide-react';
import { salonInfo, hallsData, servicesData } from '../data/salonData';

export default function Footer({ onOpenDateModal }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#18181B] text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-semibold tracking-wider text-white">
                BEYZADE
              </span>
              <span className="text-[9px] tracking-mega text-champagne uppercase font-medium mt-0.5">
                Nikah & Balo Salonları • Ankara
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed font-normal pr-4">
              Ankara Mamak Natoyolu'nda 250 – 750 kişilik kolonsuz ferah salonlarımızda düğün, kına, nişan, nikah ve kurumsal davetleriniz için eksiksiz organizasyon kalitesi sunuyoruz.
            </p>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent('Merhaba, Beyzade Düğün Salonu hakkında bilgi almak istiyorum.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-stone-300 hover:text-white bg-stone-800/80 px-3.5 py-2 rounded-sm border border-stone-700 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 mr-2 text-emerald-400" />
                <span>WhatsApp Danışma</span>
              </a>

              <a
                href={salonInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-stone-300 hover:text-white bg-stone-800/80 px-3.5 py-2 rounded-sm border border-stone-700 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 mr-2 text-rose-400" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white pb-2 border-b border-stone-800">
              Hızlı Menü
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Salonlarımız', href: '#salonlar' },
                { name: 'Hizmetler', href: '#hizmetler' },
                { name: 'Paketler & Fiyat', href: '#paketler' },
                { name: 'Fotoğraf Galerisi', href: '#galeri' },
                { name: 'Misafir Yorumları', href: '#yorumlar' },
                { name: 'Sıkça Sorulanlar', href: '#sss' },
                { name: 'İletişim & Konum', href: '#iletisim' },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-stone-400 hover:text-champagne transition-colors py-0.5 block font-medium"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Salonlarımız */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white pb-2 border-b border-stone-800">
              Salonlarımız
            </h4>
            <ul className="space-y-2.5 text-xs">
              {hallsData.map((hall) => (
                <li key={hall.id} className="text-stone-400">
                  <strong className="text-stone-200 block">{hall.title}</strong>
                  <span className="text-[11px] text-stone-500 font-normal">{hall.capacity} • Kolonsuz</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Summary */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white pb-2 border-b border-stone-800">
              İletişim & Randevu
            </h4>
            <div className="space-y-3 text-xs text-stone-400 font-normal">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                <span>{salonInfo.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-champagne shrink-0" />
                <a href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`} className="text-stone-200 hover:text-champagne font-semibold">
                  {salonInfo.phonePrimary}
                </a>
              </div>
              <div className="pt-1 text-[11px] text-stone-500 space-y-0.5">
                <div>Sabit Hat: {salonInfo.phoneLandline1}</div>
                <div>Diğer Hatlar: {salonInfo.phoneLandline2} / {salonInfo.phoneLandline3}</div>
                <div>Çalışma Saatleri: {salonInfo.workingHours}</div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div>
            © {currentYear} <strong>BEYZADE</strong> (Beyzade Nikah ve Balo Salonu). Tüm hakları saklıdır.
          </div>
          <div>
            Ankara Mamak Düğün Salonları & Davet Alanları
          </div>
        </div>

      </div>
    </footer>
  );
}
