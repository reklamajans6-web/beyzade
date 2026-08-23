import React from 'react';
import { UtensilsCrossed, Camera, Music, Sparkles, Crown, Car } from 'lucide-react';
import { servicesData } from '../data/salonData';

export default function Services() {
  const iconMap = {
    UtensilsCrossed: UtensilsCrossed,
    Camera: Camera,
    Music: Music,
    Sparkles: Sparkles,
    Crown: Crown,
    Car: Car,
  };

  return (
    <section id="hizmetler" className="py-24 bg-white relative border-t border-gold-100">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>A'dan Z'ye Eksiksiz Organizasyon</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Size Özel <span className="text-gold-gradient">Ayrıcalıklı Hizmetlerimiz</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Düğün ve davetinizin her saniyesini kusursuz kılmak için tecrübeli organizasyon ekibimiz ve son teknoloji donanımlarımızla yanınızdayız.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Sparkles;
            return (
              <div
                key={index}
                className="bg-[#FAF8F5] p-8 rounded-2xl border border-gold-200 hover:border-gold-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group shadow-sm"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-100 to-gold-200 border border-gold-300 flex items-center justify-center text-gold-700 mb-6 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-slate-950 transition-all duration-300 shadow-sm">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-gold-700 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gold-100 flex items-center text-xs text-gold-700 font-bold tracking-wider uppercase">
                  <span>Profesyonel Hizmet Garantisi</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
