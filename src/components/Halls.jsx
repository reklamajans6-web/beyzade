import React from 'react';
import { Users, Check, ArrowRight, Calendar } from 'lucide-react';
import { hallsData } from '../data/salonData';

export default function Halls({ onSelectHall }) {
  const featuredHall = hallsData.find(h => h.isFeatured) || hallsData[0];
  const secondaryHalls = hallsData.filter(h => h.id !== featuredHall.id);

  return (
    <section id="salonlar" className="py-24 bg-white border-b border-[#E8DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E8DFD1]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
              Bağımsız 3 Davet Alanı
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight">
              Salonlarımız & Kapasiteler
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-md mt-4 md:mt-0 font-normal">
            Farklı davetli sayıları ve konseptler için özel olarak tasarlanmış, tamamen kolonsuz ve ferah 3 salonumuzu inceleyin.
          </p>
        </div>

        {/* Featured Hall: Gold Balo Salonu (Large Editorial Layout) */}
        <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm overflow-hidden mb-12 group">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Image Column */}
            <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] overflow-hidden">
              <img
                src={featuredHall.image}
                alt={featuredHall.title}
                className="w-full h-full object-cover img-editorial"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-charcoal text-white text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-sm">
                {featuredHall.badge}
              </div>
              <div className="absolute bottom-4 left-4 bg-white/95 text-charcoal text-xs font-bold px-4 py-2 rounded-sm border border-stone-200 shadow-sm flex items-center">
                <Users className="w-4 h-4 mr-2 text-champagne" />
                <span>{featuredHall.capacity}</span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-champagne uppercase tracking-wider block mb-2">
                  Öne Çıkan Ana Salon
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal mb-4">
                  {featuredHall.title}
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed mb-6 font-normal">
                  {featuredHall.description}
                </p>

                {/* Event Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {featuredHall.suitableFor?.map((tag, i) => (
                    <span key={i} className="text-[11px] font-medium text-charcoal-soft bg-white border border-[#E8DFD1] px-2.5 py-1 rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Features List */}
                <div className="space-y-2.5 pt-4 border-t border-[#E8DFD1]">
                  {featuredHall.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start text-xs sm:text-sm text-charcoal-soft">
                      <Check className="w-4 h-4 text-champagne mr-2.5 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-8 mt-6">
                <button
                  onClick={() => onSelectHall(featuredHall.title)}
                  className="btn-primary w-full text-xs uppercase tracking-wider py-3.5 cursor-pointer flex items-center justify-center"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>Bu Salon İçin Tarih & Fiyat Sor</span>
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Secondary Halls: Platin & Safir */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {secondaryHalls.map((hall) => (
            <div
              key={hall.id}
              className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Photo */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={hall.image}
                    alt={hall.title}
                    className="w-full h-full object-cover img-editorial"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-charcoal text-white text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-sm">
                    {hall.badge}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/95 text-charcoal text-xs font-bold px-3.5 py-1.5 rounded-sm border border-stone-200 shadow-sm flex items-center">
                    <Users className="w-3.5 h-3.5 mr-1.5 text-champagne" />
                    <span>{hall.capacity}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal mb-3">
                    {hall.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6">
                    {hall.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 pt-4 border-t border-[#E8DFD1]">
                    {hall.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start text-xs text-charcoal-soft">
                        <Check className="w-3.5 h-3.5 text-champagne mr-2 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-6 sm:p-8 pt-0">
                <button
                  onClick={() => onSelectHall(hall.title)}
                  className="btn-secondary w-full text-xs uppercase tracking-wider py-3 cursor-pointer flex items-center justify-center"
                >
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  <span>Tarih Müsaitliğini & Fiyatını Sor</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
