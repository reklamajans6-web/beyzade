import React from 'react';
import { Star, Quote, Heart } from 'lucide-react';
import { reviewsData } from '../data/salonData';

export default function Testimonials() {
  return (
    <section id="yorumlar" className="py-24 bg-white relative border-t border-gold-100">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-rose-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>Mutlu Çiftlerimiz</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            En Özel Günlerinde <span className="text-gold-gradient">Bizi Tercih Edenler</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Wedding Halls Beyzade'de dünya evine giren ve unutulmaz anılar biriktiren çiftlerimizin gerçek deneyimleri.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviewsData.map((rev, index) => (
            <div
              key={index}
              className="bg-[#FAF8F5] p-8 rounded-2xl border border-gold-200 shadow-sm flex flex-col justify-between relative group hover:border-gold-400 hover:shadow-lg transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-gold-300 absolute top-6 right-6 pointer-events-none group-hover:text-gold-400 transition-colors opacity-40" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-6">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Details */}
              <div className="pt-4 border-t border-gold-200/60 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-slate-900 group-hover:text-gold-700 transition-colors">
                    {rev.name}
                  </h4>
                  <span className="text-xs text-gold-700 font-semibold block">
                    {rev.event}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-medium">
                  {rev.date}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
