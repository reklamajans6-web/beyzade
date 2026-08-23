import React from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { servicesData } from '../data/salonData';

export default function Services({ onSelectService }) {
  return (
    <section id="hizmetler" className="py-24 bg-[#FAF7F2] border-b border-[#E8DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E8DFD1]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
              Kusursuz Organizasyon Deneyimi
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight">
              Etkinlik ve Hizmet Alanlarımız
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-md mt-4 md:mt-0 font-normal">
            Sadece bir salon değil; karşılamadan menü servisine, canlı müzikten fotoğraf ve video prodüksiyonuna kadar anahtar teslim organizasyon sunuyoruz.
          </p>
        </div>

        {/* 2-Column & 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((srv, idx) => (
            <div
              key={srv.id}
              className={`bg-white p-8 sm:p-10 border border-[#E8DFD1] rounded-sm flex flex-col justify-between hover:border-charcoal transition-all duration-200 ${
                idx === 0 ? 'md:col-span-2 lg:col-span-2 bg-[#FAF7F2]/50' : ''
              }`}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-champagne block mb-2">
                  {srv.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal mb-4">
                  {srv.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6 font-normal">
                  {srv.benefit}
                </p>

                {/* Features */}
                <div className="space-y-2 pt-4 border-t border-[#E8DFD1]">
                  {srv.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start text-xs text-charcoal-soft">
                      <Check className="w-3.5 h-3.5 text-champagne mr-2 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-6 border-t border-[#E8DFD1]">
                <button
                  onClick={() => onSelectService(srv.title)}
                  className="btn-secondary w-full text-xs uppercase tracking-wider py-3 cursor-pointer flex items-center justify-center"
                >
                  <span>Paketleri Öğren & Tarih Sor</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
