import React from 'react';
import { Sparkles, Check, Crown, ArrowRight, Utensils } from 'lucide-react';
import { packagesData } from '../data/salonData';

export default function Packages({ onSelectPackage }) {
  return (
    <section id="paketler" className="py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>Zengin Seçenekler & Şeffaf Hizmet</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Düğün Paketleri & <span className="text-gold-gradient">Menü Seçenekleri</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Bütçenize ve hayal ettiğiniz konsepte en uygun paketi seçin; ikramlardan sahne şovlarına kadar her ayrıntıyı birlikte planlayalım.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packagesData.map((pkg, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#FFFDF9] to-[#F5ECE1] border-2 border-gold-400 shadow-xl lg:-translate-y-3'
                  : 'bg-white border border-gold-200 shadow-luxury-card hover:shadow-xl hover:border-gold-300'
              }`}
            >
              {/* Popular Tag */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-500 via-amber-400 to-gold-500 text-slate-950 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest flex items-center shadow-md">
                  <Crown className="w-3.5 h-3.5 mr-1" />
                  {pkg.tag}
                </div>
              )}

              <div>
                {!pkg.popular && (
                  <span className="inline-block text-xs font-bold text-gold-700 uppercase tracking-widest mb-2">
                    {pkg.tag}
                  </span>
                )}

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                  {pkg.name}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {pkg.description}
                </p>

                {/* Items List */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  {pkg.items.map((item, idx) => (
                    <div key={idx} className="flex items-start text-xs sm:text-sm text-slate-700">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mr-2.5 mt-0.5 ${
                        pkg.popular ? 'bg-gold-500 text-slate-950' : 'bg-gold-100 text-gold-700 border border-gold-300'
                      }`}>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-8 mt-6 border-t border-slate-100">
                <button
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                    pkg.popular
                      ? 'btn-gold shadow-gold-glow'
                      : 'btn-outline-gold hover:btn-gold'
                  }`}
                >
                  <span>Bu Paket İçin Teklif Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Menu Tasting Note */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-gold-300 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-700 flex items-center justify-center shrink-0 border border-gold-300">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-slate-900 font-serif text-lg font-bold">Önceden Menü Tadımı & Özel Kişiselleştirme</h4>
              <p className="text-xs sm:text-sm text-slate-600">Tüm menülerimiz düğün öncesinde tadım yapılabilir ve davetlilerinizin özel tercihlerine göre uyarlanabilir.</p>
            </div>
          </div>
          <button
            onClick={() => onSelectPackage("Özel Kişiselleştirilmiş Menü")}
            className="shrink-0 px-5 py-2.5 rounded-lg btn-outline-gold text-xs font-bold uppercase tracking-wider"
          >
            Menü Randevusu Al
          </button>
        </div>

      </div>
    </section>
  );
}
