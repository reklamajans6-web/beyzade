import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function FloatingWidgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const whatsappMessage = encodeURIComponent(
    'Merhaba, Wedding Halls Beyzade düğün salonu hakkında bilgi ve fiyat teklifi almak istiyorum.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
      
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3 rounded-full bg-white hover:bg-gold-500 hover:text-slate-950 text-gold-700 border border-gold-300 shadow-xl transition-all duration-300 transform hover:scale-110 cursor-pointer"
          aria-label="Yukarı Çık"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${salonInfo.whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group relative flex items-center bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105"
        aria-label="WhatsApp İletişim"
      >
        {/* Pulsing Outer Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping pointer-events-none" />
        
        <MessageCircle className="w-6 h-6 shrink-0" />
        <span className="hidden sm:inline-block font-bold text-xs ml-2.5 tracking-wide">
          WhatsApp'tan Yazın
        </span>
      </a>

      {/* Mobile Fixed Call Bar on Bottom */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gold-300 p-2.5 flex items-center justify-around gap-2 pointer-events-auto shadow-2xl">
        <a
          href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
          className="flex-1 py-3 px-3 rounded-xl btn-gold text-slate-950 font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md active:scale-95 transition-all"
        >
          <Phone className="w-4 h-4" />
          <span>Hemen Ara: {salonInfo.phonePrimary}</span>
        </a>
        <a
          href={`https://wa.me/${salonInfo.whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-md active:scale-95 transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Teklif</span>
        </a>
      </div>

    </div>
  );
}
