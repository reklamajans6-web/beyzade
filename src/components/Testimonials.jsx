import React from 'react';
import { Star, ExternalLink, MessageSquare, Instagram, ArrowRight } from 'lucide-react';
import { googleReviewsData, salonInfo } from '../data/salonData';

export default function Testimonials() {
  return (
    <section id="yorumlar" className="py-24 bg-white border-b border-[#E8DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E8DFD1]">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-champagne mb-2">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Gerçek Çift Deneyimleri</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight">
              Onaylı Misafir Yorumları
            </h2>
          </div>

          {/* Rating Summary Card */}
          <div className="mt-6 md:mt-0 p-4 bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm flex items-center space-x-4">
            <div>
              <div className="flex items-center space-x-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <div className="text-xs text-charcoal-soft font-semibold">
                ⭐ {googleReviewsData.rating} / 5 <span className="text-charcoal-light font-normal">({googleReviewsData.totalReviews})</span>
              </div>
            </div>

            <a
              href={googleReviewsData.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-champagne hover:text-champagne-hover flex items-center border-l border-[#E8DFD1] pl-4 uppercase tracking-wider"
            >
              <span>Düğün.com'da İncele</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
            </a>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {googleReviewsData.reviews.map((rev, index) => (
            <div
              key={index}
              className="bg-[#FAF7F2] p-8 sm:p-10 border border-[#E8DFD1] rounded-sm flex flex-col justify-between"
            >
              <div>
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-charcoal-soft leading-relaxed italic mb-8 font-normal">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-[#E8DFD1] flex justify-between items-end">
                <div>
                  <h4 className="font-serif text-lg font-normal text-charcoal">
                    {rev.author}
                  </h4>
                  <span className="text-xs text-champagne font-medium block">
                    {rev.event}
                  </span>
                </div>
                <span className="text-[11px] text-charcoal-light font-normal">
                  {rev.date}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Instagram Social Proof Card */}
        <div className="p-8 sm:p-10 bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-champagne block">
                Canlı Davet Paylaşımları
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-charcoal">
                Bizi Instagram'da Takip Edin
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5 font-normal">
                En güncel düğün videoları, masa konseptleri ve çiftlerimizin mutlu anlarını Instagram hikayelerimizden izleyin.
              </p>
            </div>
          </div>

          <a
            href={salonInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0 py-3.5 px-6 text-xs uppercase tracking-wider flex items-center"
          >
            <span>Instagram'da Keşfet</span>
            <ExternalLink className="w-3.5 h-3.5 ml-2" />
          </a>
        </div>

      </div>
    </section>
  );
}
