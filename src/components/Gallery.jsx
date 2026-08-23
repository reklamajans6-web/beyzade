import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Calendar, MapPin } from 'lucide-react';
import { galleryData, galleryCategories } from '../data/salonData';

export default function Gallery({ onOpenDateModal }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const filteredItems = activeFilter === 'all'
    ? galleryData
    : galleryData.filter(item => item.category === activeFilter);

  const openLightbox = (index) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="galeri" className="py-24 bg-[#FAF7F2] border-b border-[#E8DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#E8DFD1]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
              Atmosfer ve Detaylar
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight">
              Fotoğraf Galerisi
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-md mt-4 md:mt-0 font-normal">
            Beyzade salonlarımızın mimarisini, masa ve ışık düzenlemelerini ve gerçek davet anlarını yakından keşfedin.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {galleryCategories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all duration-200 cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-charcoal text-white'
                  : 'bg-white text-charcoal-soft border border-[#E8DFD1] hover:border-charcoal'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className={`group relative overflow-hidden bg-stone-200 rounded-sm cursor-pointer border border-[#E8DFD1] ${
                item.aspect === 'portrait' ? 'h-96 sm:h-[420px]' : 'h-72 sm:h-80'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover img-editorial"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />
              
              {/* Overlay Caption on Hover */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-end">
                  <div className="w-8 h-8 rounded-full bg-white/90 text-charcoal flex items-center justify-center shadow-sm">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-white font-normal drop-shadow-md">
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-stone-300 uppercase tracking-widest font-medium">
                    Büyütmek için tıklayın
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contextual Gallery CTA */}
        <div className="mt-14 p-8 bg-white border border-[#E8DFD1] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-serif text-2xl font-normal text-charcoal">
              Salonlarımızı Yerinde Görmek İster misiniz?
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-muted font-normal">
              Haftanın her günü kahve eşliğinde salonlarımızı gezebilir, atmosferi bizzat deneyimleyebilirsiniz.
            </p>
          </div>

          <button
            onClick={onOpenDateModal}
            className="btn-primary shrink-0 py-3.5 px-7 text-xs uppercase tracking-wider cursor-pointer flex items-center"
          >
            <Calendar className="w-4 h-4 mr-2" />
            <span>Bu Mekanı Görmek İstiyorum</span>
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
          
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 p-3 rounded-full transition-colors cursor-pointer z-10"
            aria-label="Kapat"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev */}
          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors cursor-pointer z-10"
            aria-label="Önceki Fotoğraf"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image */}
          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredItems[selectedImageIndex].image}
              alt={filteredItems[selectedImageIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-sm shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-normal">
                {filteredItems[selectedImageIndex].title}
              </h3>
              <p className="text-xs text-stone-400 mt-1 uppercase tracking-widest">
                {selectedImageIndex + 1} / {filteredItems.length} Fotoğraf
              </p>
            </div>
          </div>

          {/* Next */}
          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors cursor-pointer z-10"
            aria-label="Sonraki Fotoğraf"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

        </div>
      )}

    </section>
  );
}
