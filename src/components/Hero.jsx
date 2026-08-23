import React from 'react';
import { Sparkles, Calendar, MessageCircle, ChevronDown } from 'lucide-react';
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
    <section className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-[#FAF8F5]">
      
      {/* Background Image with Bright Luminous Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2000&q=85"
          alt="Wedding Halls Beyzade Balo Salonu"
          className="w-full h-full object-cover object-center scale-105 opacity-35"
        />
        {/* Soft Warm Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/90 via-[#FAF8F5]/80 to-[#FAF8F5]" />
        
        {/* Subtle Decorative Golden Circles */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-100/60 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-gold-300 shadow-sm text-gold-800 text-xs sm:text-sm font-semibold mb-6 backdrop-blur-md animate-float">
          <Sparkles className="w-4 h-4 text-gold-500" />
          <span>Ankara Mamak'ın En Seçkin Davet & Balo Salonu</span>
        </div>

        {/* Big Typography Header */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 max-w-4xl leading-[1.15] mb-6">
          Hayallerinizi <span className="text-gold-gradient italic">İhtişamla</span> Gerçeğe Dönüştürüyoruz
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-700 max-w-2xl font-normal leading-relaxed mb-8 sm:mb-10">
          <strong className="text-slate-900 font-semibold">500 – 1000 Kişilik</strong> yüksek tavanlı & tamamen kolonsuz salonlarımızda; gurme lezzetler, kristal zarafet ve profesyonel hizmetle unutulmaz anlar yaşayın.
        </p>

        {/* CTA Button Group */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12 sm:mb-16">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-xl btn-gold text-sm sm:text-base font-bold uppercase tracking-wider flex items-center justify-center cursor-pointer shadow-gold-glow"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Ücretsiz Fiyat Teklifi Al
          </button>

          <a
            href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent('Merhaba, Wedding Halls Beyzade salonları hakkında bilgi ve güncel fiyat teklifi almak istiyorum.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-bold flex items-center justify-center transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp ile Danışın
          </a>

          <button
            onClick={() => scrollToSection('#salonlar')}
            className="w-full sm:w-auto px-7 py-4 rounded-xl btn-outline-gold text-sm sm:text-base font-bold flex items-center justify-center cursor-pointer"
          >
            Salonlarımızı Keşfet
          </button>
        </div>

        {/* Quick Highlights / Stats Grid */}
        <div className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 pt-4">
          {salonInfo.stats.map((stat, index) => (
            <div
              key={index}
              className="glass-panel rounded-2xl p-4 sm:p-5 text-center border border-gold-200/80 hover:border-gold-400/80 transition-all group shadow-sm hover:shadow-md"
            >
              <div className="font-serif text-2xl sm:text-4xl font-bold text-gold-gradient group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-700 mt-1 font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Down Arrow indicator */}
      <div className="relative z-10 flex justify-center mt-8">
        <button
          onClick={() => scrollToSection('#hakkimizda')}
          className="text-gold-600 hover:text-gold-700 animate-bounce p-2 transition-colors cursor-pointer"
          aria-label="Aşağı kaydır"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>

    </section>
  );
}
