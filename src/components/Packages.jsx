import React from 'react';
import { Check, ArrowRight, Utensils } from 'lucide-react';
import { packagesData } from '../data/salonData';

export default function Packages({ onSelectPackage }) {
  return (
    <section id="paketler" className="py-24 bg-white border-b border-[#E8DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E8DFD1]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
              İkram ve Menü Çeşitleri
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight">
              Düğün Paketleri & İkramlar
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-md mt-4 md:mt-0 font-normal">
            Bütçenize ve hayalinizdeki konsepte en uygun menüyü seçin; ikramlardan sahneye tüm ayrıntıları birlikte belirleyelim.
          </p>
        </div>

        {/* 3 Packages Editorial Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packagesData.map((pkg, index) => (
            <div
              key={index}
              className={`p-8 sm:p-10 rounded-sm flex flex-col justify-between transition-all duration-200 ${
                pkg.popular
                  ? 'bg-[#FAF7F2] border-2 border-charcoal shadow-sm'
                  : 'bg-white border border-[#E8DFD1]'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-[11px] font-semibold uppercase tracking-wider ${
                    pkg.popular ? 'text-champagne font-bold' : 'text-charcoal-light'
                  }`}>
                    {pkg.tag}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal mb-3">
                  {pkg.name}
                </h3>

                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6 font-normal">
                  {pkg.description}
                </p>

                {/* Items */}
                <div className="space-y-2.5 pt-6 border-t border-[#E8DFD1]">
                  {pkg.items.map((item, idx) => (
                    <div key={idx} className="flex items-start text-xs sm:text-sm text-charcoal-soft">
                      <Check className="w-4 h-4 text-champagne mr-2.5 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Button */}
              <div className="pt-8 mt-6 border-t border-[#E8DFD1]">
                <button
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full py-3.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    pkg.popular
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  <span>Bu Paketi Seç & Teklif Al</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 inline" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Menu Tasting Strip */}
        <div className="mt-12 p-6 sm:p-8 bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white border border-[#E8DFD1] rounded-sm flex items-center justify-center text-champagne shrink-0">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-lg sm:text-xl font-normal text-charcoal">
                Düğün Öncesi Menü Tadımı & Özel Kişiselleştirme
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
                Tüm menülerimiz anlaşma öncesinde veya sonrasında çiftlerimiz tarafından tadılabilir ve misafir tercihlerine göre uyarlanabilir.
              </p>
            </div>
          </div>
          
          <button
            onClick={() => onSelectPackage("Özel Menü & Tadım Randevusu")}
            className="btn-secondary shrink-0 text-xs uppercase tracking-wider py-3 px-5 cursor-pointer"
          >
            Tadım Randevusu Al
          </button>
        </div>

      </div>
    </section>
  );
}
