import React from 'react';
import { ArrowRight, MessageCircle, Calendar, ShieldCheck, MapPin, Users, Sparkles, Utensils } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function Hero({ onOpenDateModal }) {
  const whatsappMessage = encodeURIComponent(
    'Merhaba, Beyzade Düğün Salonu hakkında bilgi ve 2026 sezonu tarih müsaitliği almak istiyorum.'
  );

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-32 sm:pt-36 pb-10 bg-[#FAF7F2] overflow-hidden border-b border-[#E8DFD1]">
      
      {/* Immersive Photo Backdrop - Real Beyzade Ballroom */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.dugun.com/gallery/119261/preview_beyzade-nikah-ve-balo-salonu_8KqkSYA4.jpg"
          alt="Beyzade Nikah ve Balo Salonu Ankara"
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
          <span>ANKARA MAMAK</span>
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
          Ankara Mamak Natoyolu'nda <strong>250'den 750 kişiye kadar 3 farklı kolonsuz salonumuz</strong>, gurme menülerimiz ve eksiksiz organizasyon kalitemizle en özel gününüze ev sahipliği yapıyoruz.
        </p>

        {/* 2 Clear Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onOpenDateModal}
            className="btn-primary w-full sm:w-auto text-xs uppercase tracking-wider py-4 px-8 shadow-sm cursor-pointer flex items-center justify-center"
          >
            <Calendar className="w-4 h-4 mr-2" />
            <span>Tarih Uygunluğunu Sor</span>
          </button>

          <a
            href={`https://wa.me/${salonInfo.whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary w-full sm:w-auto text-xs uppercase tracking-wider py-4 px-7 flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 mr-2 text-emerald-700" />
            <span>WhatsApp'tan Bilgi Al</span>
          </a>
        </div>

      </div>

      {/* Trust & Indicators Strip (Güven Bölümü) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12 pt-8 border-t border-[#E8DFD1]">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center sm:text-left">
          {salonInfo.trustPillars.map((pillar, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-baseline justify-center sm:justify-start space-x-1">
                <span className="font-serif text-2xl sm:text-3xl font-normal text-charcoal">
                  {pillar.value}
                </span>
                <span className="text-xs font-semibold text-champagne">
                  {pillar.unit}
                </span>
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft">
                {pillar.label}
              </div>
              <div className="text-[11px] text-charcoal-light font-normal leading-snug">
                {pillar.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
