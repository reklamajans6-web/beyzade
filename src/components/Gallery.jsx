import React, { useState } from 'react';
import { Sparkles, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { galleryData } from '../data/salonData';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const filterTabs = [
    { id: 'all', label: 'Tümü' },
    { id: 'dugun', label: 'Düğün & Balo' },
    { id: 'kina', label: 'Kına Gecesi' },
    { id: 'nisan', label: 'Nişan & Nikah' },
    { id: 'dekor', label: 'Masa & Konsept Süsleme' },
  ];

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
    <section id="galeri" className="py-24 bg-white relative border-t border-gold-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>Fotoğraf & Atmosfer</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Beyzade <span className="text-gold-gradient">Görsel Galerisi</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Salonlarımızın eşsiz atmosferine, zarafet dolu masa düzenlemelerine ve unutulmaz kutlama anlarına göz atın.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-gold-500 text-slate-950 shadow-gold-glow'
                  : 'bg-gold-50 text-slate-700 hover:bg-gold-100 border border-gold-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer bg-white border border-gold-200 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20 opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              
              {/* Zoom Icon overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-gold-500 text-slate-950 flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-serif text-sm sm:text-base font-bold drop-shadow-md">
                  {item.title}
                </p>
                <span className="text-[11px] text-gold-300 uppercase tracking-wider font-semibold">
                  Büyütmek için tıklayın
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-gold-400 bg-slate-800/80 p-3 rounded-full border border-slate-700 transition-all cursor-pointer z-10"
            aria-label="Kapat"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 text-white bg-slate-800/80 hover:bg-gold-500 hover:text-slate-950 p-3 rounded-full border border-slate-700 transition-all cursor-pointer z-10"
            aria-label="Önceki"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image and Title */}
          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredItems[selectedImageIndex].image}
              alt={filteredItems[selectedImageIndex].title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl border border-gold-500/30 shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="font-serif text-lg sm:text-2xl text-white font-bold">
                {filteredItems[selectedImageIndex].title}
              </h3>
              <p className="text-xs sm:text-sm text-gold-400 mt-1">
                {selectedImageIndex + 1} / {filteredItems.length} Fotoğraf
              </p>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 text-white bg-slate-800/80 hover:bg-gold-500 hover:text-slate-950 p-3 rounded-full border border-slate-700 transition-all cursor-pointer z-10"
            aria-label="Sonraki"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

        </div>
      )}

    </section>
  );
}
