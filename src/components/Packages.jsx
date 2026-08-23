import React from 'react';
import { Check, ArrowRight, Utensils, Tag, MessageCircle, Calendar } from 'lucide-react';
import { packagesData, salonInfo } from '../data/salonData';

export default function Packages({ onSelectPackage }) {
  return (
    <section id="paketler" className="py-24 bg-white border-b border-[#E8DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#E8DFD1]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
              Şeffaf Fiyatlandırma & Paketler
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight">
              Düğün Paketleri & Seçenekler
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-md mt-4 md:mt-0 font-normal">
            Başlangıç paketlerimizi inceleyin; davetli sayınıza ve tercih ettiğiniz menüye göre size en uygun teklifi hazırlayalım.
          </p>
        </div>

        {/* Special Limited Campaign Banner */}
        {salonInfo.specialOffer && (
          <div className="mb-12 p-6 sm:p-7 bg-[#FAF7F2] border border-champagne rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-11 h-11 bg-white border border-champagne/40 rounded-sm flex items-center justify-center text-champagne shrink-0">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-champagne block">
                  Özel Kampanya
                </span>
                <h4 className="font-serif text-lg sm:text-xl font-normal text-charcoal">
                  {salonInfo.specialOffer.title}: <span className="font-semibold text-charcoal">{salonInfo.specialOffer.description}</span>
                </h4>
              </div>
            </div>
            <button
              onClick={() => onSelectPackage("Erken Rezervasyon 60.000 TL Kampanyası")}
              className="btn-primary text-xs uppercase tracking-wider py-3 px-6 shrink-0 cursor-pointer"
            >
              Kampanyadan Yararlan
            </button>
          </div>
        )}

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

                {/* Price Display */}
                <div className="my-4 p-3.5 bg-white border border-[#E8DFD1] rounded-sm">
                  <div className="text-xs text-charcoal-muted flex justify-between py-1 border-b border-[#E8DFD1]/60">
                    <span>Hafta İçi:</span>
                    <strong className="text-charcoal font-semibold">{pkg.priceWeekday}</strong>
                  </div>
                  <div className="text-xs text-charcoal-muted flex justify-between py-1">
                    <span>Hafta Sonu:</span>
                    <strong className="text-charcoal font-semibold">{pkg.priceWeekend}</strong>
                  </div>
                </div>

                <p className="text-xs text-charcoal-muted leading-relaxed mb-6 font-normal">
                  {pkg.description}
                </p>

                {/* Items */}
                <div className="space-y-2.5 pt-4 border-t border-[#E8DFD1]">
                  {pkg.items.map((item, idx) => (
                    <div key={idx} className="flex items-start text-xs sm:text-sm text-charcoal-soft">
                      <Check className="w-4 h-4 text-champagne mr-2.5 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-8 mt-6 border-t border-[#E8DFD1] space-y-2.5">
                <button
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full py-3.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center ${
                    pkg.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  <span>Size Özel Teklif Alın</span>
                </button>

                <a
                  href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(`Merhaba, ${pkg.name} hakkında detayları ve müsait tarihleri WhatsApp üzerinden öğrenmek istiyorum.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-muted hover:text-charcoal flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-700" />
                  <span>Detayları WhatsApp'tan Öğren</span>
                </a>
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
