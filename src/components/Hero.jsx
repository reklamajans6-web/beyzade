import React from 'react';
import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function Hero({ onOpenBooking }) {
  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-32 sm:pt-36 pb-12 bg-[#FAF7F2] overflow-hidden border-b border-[#E8DFD1]">
      
      {/* Immersive Editorial Photo Backdrop with Subtle Lighting */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=85"
          alt="Beyzade Balo ve Davet Salonu"
          className="w-full h-full object-cover object-center opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/80 to-[#FAF7F2]/60" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto flex flex-col items-center">
        
        {/* Positioning Tag */}
        <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-champagne mb-6 pb-1 border-b border-champagne/40">
          <span>BEYZADE</span>
          <span>•</span>
          <span>DÜĞÜN &bull; KINA &bull; NİŞAN &bull; DAVET</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-charcoal tracking-tight leading-[1.12] mb-6 max-w-4xl">
          Hayalinizdeki Davetin <br className="hidden sm:block" />
          <span className="italic font-normal">Zarif ve Görkemli</span> Adresi
        </h1>

        {/* Natural Microcopy Subtitle */}
        <p className="text-base sm:text-lg text-charcoal-muted max-w-2xl font-normal leading-relaxed mb-10">
          Ankara Mamak'ta <strong>500'den 1000 kişiye kadar</strong> kolonsuz ferah mimarimiz, usta şeflerimizin gurme lezzetleri ve profesyonel organizasyon ekibimizle en özel gününüze ev sahipliği yapıyoruz.
        </p>

        {/* 2 Clear CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenBooking}
            className="btn-primary w-full sm:w-auto text-xs uppercase tracking-wider py-4 px-8 shadow-sm cursor-pointer"
          >
            <span>Ücretsiz Fiyat Teklifi Al</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>

          <a
            href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent('Merhaba, Beyzade salonları hakkında 2026 sezonu müsaitlik ve fiyat bilgisi almak istiyorum.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full sm:w-auto text-xs uppercase tracking-wider py-4 px-7 flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 mr-2 text-emerald-700" />
            <span>WhatsApp'tan Bilgi Al</span>
          </a>
        </div>

      </div>

      {/* Editorial Metrics & Stats Strip */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12 pt-8 border-t border-[#E8DFD1]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left">
          {salonInfo.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                {stat.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft">
                {stat.label}
              </div>
              <div className="text-[11px] text-charcoal-light font-normal">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
