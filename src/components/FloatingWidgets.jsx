import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp, Calendar } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function FloatingWidgets({ onOpenDateModal }) {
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
    'Merhaba, Beyzade Düğün Salonu hakkında bilgi ve 2026 sezonu tarih müsaitliği almak istiyorum.'
  );

  return (
    <>
      {/* Desktop Floating Actions (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none hidden sm:flex">
        
        {/* Scroll to Top */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="pointer-events-auto p-2.5 rounded-full bg-white text-charcoal hover:bg-charcoal hover:text-white border border-[#E8DFD1] shadow-md transition-all duration-200 cursor-pointer"
            aria-label="Yukarı Çık"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Floating WhatsApp CTA */}
        <a
          href={`https://wa.me/${salonInfo.whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto flex items-center bg-[#25D366] hover:bg-[#1EBE5D] text-white px-4 py-3 rounded-full shadow-lg transition-all duration-200 hover:-translate-y-0.5"
          aria-label="WhatsApp Danışma"
        >
          <MessageCircle className="w-5 h-5 shrink-0" />
          <span className="font-semibold text-xs ml-2 tracking-wide">
            WhatsApp'tan Bilgi Al
          </span>
        </a>

      </div>

      {/* Mobile Bottom Fixed Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-[#E8DFD1] p-2.5 flex items-center gap-2 shadow-2xl">
        <button
          onClick={onOpenDateModal}
          className="flex-1 py-3 px-2 rounded-sm btn-primary text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-1"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Tarih Sor</span>
        </button>

        <a
          href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
          className="flex-1 py-3 px-2 rounded-sm btn-secondary text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-1"
        >
          <Phone className="w-3.5 h-3.5 text-champagne" />
          <span>Hemen Ara</span>
        </a>

        <a
          href={`https://wa.me/${salonInfo.whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 px-2 rounded-sm bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-1 shadow-sm"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
