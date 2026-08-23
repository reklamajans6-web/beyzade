import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { whyBeyzadeFeatures, salonInfo } from '../data/salonData';

export default function AboutUs({ onOpenBooking }) {
  return (
    <section id="neden-beyzade" className="py-24 bg-[#FAF7F2] border-b border-[#E8DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
            Hizmet ve Mimari Standartlarımız
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight mb-4">
            Neden Beyzade Düğün Salonları?
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed font-normal">
            15 yılı aşkın tecrübemizle, çiftlerimizin en özel anlarını hiçbir ayrıntıyı şansa bırakmadan, profesyonel bir organizasyon anlayışıyla yönetiyoruz.
          </p>
        </div>

        {/* Minimalist Editorial Hairline Grid (NOT bubble cards!) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E8DFD1] bg-white">
          {whyBeyzadeFeatures.map((feat, index) => (
            <div
              key={index}
              className="p-8 sm:p-10 border-r border-b border-[#E8DFD1] flex flex-col justify-between hover:bg-[#FAF7F2]/60 transition-colors duration-200"
            >
              <div>
                <span className="font-serif text-2xl font-light text-champagne/80 block mb-6">
                  {feat.number}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-charcoal mb-3">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Bottom Assurance Strip */}
        <div className="mt-12 pt-8 border-t border-[#E8DFD1] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3 text-xs sm:text-sm text-charcoal-muted">
            <MapPin className="w-4 h-4 text-champagne shrink-0" />
            <span>Natoyolu Caddesi No:8 Mamak / Ankara • İş Bankası Mamak Şubesi Yanı</span>
          </div>

          <button
            onClick={onOpenBooking}
            className="btn-champagne text-xs uppercase tracking-wider py-3 px-6 cursor-pointer"
          >
            <span>2026 Sezonu İçin Bilgi Alın</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>

      </div>
    </section>
  );
}
