import React from 'react';
import { Users, Sparkles, Check, ArrowRight } from 'lucide-react';
import { hallsData } from '../data/salonData';

export default function Halls({ onSelectHall }) {
  return (
    <section id="salonlar" className="py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>Mekanlarımız</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Her Davete Uygun <span className="text-gold-gradient">Görkemli Salonlarımız</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Tamamen kolonsuz mimari, yüksek tavan ferahlığı ve ihtiyacınıza göre esnek kapasite alternatifleriyle tasarlanmış özel davet alanlarımızı inceleyin.
          </p>
        </div>

        {/* Halls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hallsData.map((hall) => (
            <div
              key={hall.id}
              className="bg-white rounded-2xl overflow-hidden flex flex-col justify-between group border border-gold-200 shadow-luxury-card hover:shadow-xl hover:border-gold-400 transition-all duration-300"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={hall.image}
                    alt={hall.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />
                  
                  {/* Top Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-gold-500 text-slate-950 shadow-md">
                      {hall.badge}
                    </span>
                  </div>

                  {/* Capacity Pill */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-gold-300 shadow-md">
                    <div className="flex items-center space-x-2 text-gold-800 text-sm font-bold">
                      <Users className="w-4 h-4 text-gold-600" />
                      <span>{hall.capacity}</span>
                    </div>
                    <span className="text-[11px] text-slate-700 uppercase tracking-wider font-bold">
                      Kolonsuz Alan
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3 group-hover:text-gold-700 transition-colors">
                    {hall.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {hall.description}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                    {hall.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start text-xs sm:text-sm text-slate-700 font-medium">
                        <div className="w-4 h-4 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center shrink-0 mr-2.5 mt-0.5 border border-gold-300">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectHall(hall.title)}
                  className="w-full py-3.5 px-4 rounded-xl btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer shadow-gold-glow"
                >
                  <span>Bu Salon İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
