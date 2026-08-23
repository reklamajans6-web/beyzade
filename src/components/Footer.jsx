import React from 'react';
import { Sparkles, MapPin, Phone, MessageCircle, Heart, ChevronRight } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function Footer({ onOpenBooking }) {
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
    <footer className="bg-[#FAF4EB] text-slate-700 border-t border-gold-300 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-gold-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold-200">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-gold-400 bg-white flex items-center justify-center text-gold-600 shadow-sm">
                <Sparkles className="w-5 h-5 text-gold-500" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-gold-gradient uppercase leading-tight">
                  Wedding Halls
                </span>
                <span className="text-[10px] tracking-[0.25em] text-slate-700 uppercase font-bold">
                  Beyzade Davet & Balo
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed font-normal pr-4">
              Ankara Mamak Natoyolu'nda 500 – 1000 kişilik kolonsuz ferah salonlarımızda düğün, kına, nişan, sünnet ve kurumsal davetleriniz için kusursuz organizasyon ve lüks hizmet anlayışı sunuyoruz.
            </p>

            <div className="pt-2 flex items-center space-x-4">
              <a
                href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent('Merhaba, salonunuz hakkında bilgi almak istiyorum.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4 mr-1.5" />
                WhatsApp Canlı Destek
              </a>
              <button
                onClick={onOpenBooking}
                className="px-4 py-2 rounded-lg btn-outline-gold text-xs font-bold"
              >
                Teklif Al
              </button>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-slate-900 tracking-wide border-l-2 border-gold-500 pl-3">
              Hızlı Bağlantılar
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { name: 'Salonlarımız & Mekanlar', href: '#salonlar' },
                { name: 'Organizasyon Hizmetleri', href: '#hizmetler' },
                { name: 'Düğün Menüleri & Paketler', href: '#paketler' },
                { name: 'Fotoğraf Galerisi', href: '#galeri' },
                { name: 'Mutlu Çift Yorumları', href: '#yorumlar' },
                { name: 'Sıkça Sorulan Sorular', href: '#sss' },
                { name: 'İletişim & Yol Tarifi', href: '#iletisim' },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center text-slate-700 hover:text-gold-700 transition-colors py-0.5 font-medium"
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-1 text-gold-600" />
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Summary */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-bold text-slate-900 tracking-wide border-l-2 border-gold-500 pl-3">
              İletişim Bilgileri
            </h4>
            
            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <span>{salonInfo.address} ({salonInfo.locationHint})</span>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-600 shrink-0" />
                <a href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`} className="text-slate-900 hover:text-gold-700 font-bold">
                  {salonInfo.phonePrimary}
                </a>
              </div>

              <div className="text-xs text-slate-600 pl-8 space-y-1">
                <div>Sabit Hat: <a href={`tel:${salonInfo.phoneLandline1.replace(/\s/g, '')}`} className="text-slate-800 hover:text-gold-700 font-semibold">{salonInfo.phoneLandline1}</a></div>
                <div>Diğer Hatlar: {salonInfo.phoneLandline2} / {salonInfo.phoneLandline3}</div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-4 text-center sm:text-left font-medium">
          <div>
            © {currentYear} <strong>Wedding Halls Beyzade</strong> (Beyzade Nikah & Balo Salonları). Tüm hakları saklıdır.
          </div>
          <div className="flex items-center space-x-1 text-slate-600">
            <span>Hayallerinizdeki düğün için sevgiyle hazırlandı</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>

      </div>
    </footer>
  );
}
