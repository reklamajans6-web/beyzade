import React from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink, MessageCircle, Instagram } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function Contact() {
  return (
    <section id="iletisim" className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E8DFD1]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
              Merkezi Konum & Ulaşım
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight">
              İletişim & Konum Bilgileri
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-md mt-4 md:mt-0 font-normal">
            Ankara Mamak Natoyolu Caddesi üzerindeki salonlarımızı dilediğiniz gün ziyaret edebilir, davet alanlarımızı yerinde inceleyebilirsiniz.
          </p>
        </div>

        {/* 2-Column Editorial Grid: Details & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address */}
            <div className="bg-white p-6 sm:p-8 border border-[#E8DFD1] rounded-sm">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-champagne shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl font-normal text-charcoal mb-2">
                    Açık Adres
                  </h3>
                  <address className="not-italic text-sm text-charcoal-soft leading-relaxed">
                    {salonInfo.address}
                  </address>
                  <p className="text-xs text-champagne font-medium mt-1">
                    📍 {salonInfo.locationHint}
                  </p>
                  <div className="pt-4 mt-4 border-t border-[#E8DFD1]">
                    <a
                      href={salonInfo.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-semibold text-charcoal hover:text-champagne uppercase tracking-wider transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5 mr-1.5 text-champagne" />
                      <span>Google Haritalarda Yol Tarifi</span>
                      <ExternalLink className="w-3 h-3 ml-1 text-stone-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Phone Numbers */}
            <div className="bg-white p-6 sm:p-8 border border-[#E8DFD1] rounded-sm">
              <div className="flex items-start space-x-4">
                <Phone className="w-5 h-5 text-champagne shrink-0 mt-1" />
                <div className="w-full">
                  <h3 className="font-serif text-xl font-normal text-charcoal mb-3">
                    Telefon & WhatsApp
                  </h3>
                  
                  {/* Primary Mobile / WhatsApp Box */}
                  <div className="p-3.5 bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm mb-4">
                    <span className="text-[10px] font-semibold text-charcoal-muted uppercase tracking-wider block mb-1">
                      Doğrudan İletişim / WhatsApp Danışma
                    </span>
                    <a
                      href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                      className="text-lg font-serif font-semibold text-charcoal hover:text-champagne transition-colors flex items-center justify-between"
                    >
                      <span>{salonInfo.phonePrimary}</span>
                      <span className="text-xs btn-primary py-1 px-2.5 rounded-sm">Hemen Ara</span>
                    </a>
                  </div>

                  {/* Landlines */}
                  <div className="space-y-1.5 text-xs text-charcoal-soft">
                    <div className="flex justify-between py-1 border-b border-[#E8DFD1]">
                      <span className="text-charcoal-muted">Sabit Hat 1:</span>
                      <a href={`tel:${salonInfo.phoneLandline1.replace(/\s/g, '')}`} className="font-semibold text-charcoal hover:text-champagne">
                        {salonInfo.phoneLandline1}
                      </a>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E8DFD1]">
                      <span className="text-charcoal-muted">Sabit Hat 2:</span>
                      <a href={`tel:${salonInfo.phoneLandline2.replace(/\s/g, '')}`} className="font-semibold text-charcoal hover:text-champagne">
                        {salonInfo.phoneLandline2}
                      </a>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-charcoal-muted">Sabit Hat 3:</span>
                      <a href={`tel:${salonInfo.phoneLandline3.replace(/\s/g, '')}`} className="font-semibold text-charcoal hover:text-champagne">
                        {salonInfo.phoneLandline3}
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Hours & Social */}
            <div className="bg-white p-6 border border-[#E8DFD1] rounded-sm flex items-start space-x-4">
              <Clock className="w-5 h-5 text-champagne shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-lg font-normal text-charcoal mb-1">
                  Ziyaret & Danışma Saatleri
                </h3>
                <p className="text-sm text-charcoal-soft">
                  {salonInfo.workingHours}
                </p>
                <p className="text-xs text-charcoal-muted mt-1 font-normal">
                  Hafta içi ve hafta sonu randevu alarak salonlarımızı bizzat gezebilirsiniz.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Embed Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-white p-4 border border-[#E8DFD1] rounded-sm flex-1 flex flex-col justify-between min-h-[460px]">
              
              {/* Header Bar above map */}
              <div className="flex justify-between items-center px-3 py-2.5 border-b border-[#E8DFD1] mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  <span className="text-xs font-semibold text-charcoal">
                    Beyzade Düğün Salonu Konumu (Google Maps)
                  </span>
                </div>
                <a
                  href={salonInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs uppercase tracking-wider py-1.5 px-3.5"
                >
                  <Navigation className="w-3 h-3 mr-1.5 inline" />
                  <span>Yol Tarifi Al</span>
                </a>
              </div>

              {/* Iframe */}
              <div className="relative flex-1 w-full rounded-sm overflow-hidden border border-[#E8DFD1]">
                <iframe
                  title="Beyzade Düğün Salonu Google Maps Konumu"
                  src="https://maps.google.com/maps?q=39.9230277,32.9037957&hl=tr&z=17&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '380px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>

              {/* Bottom Note */}
              <div className="mt-3 px-3 py-2 text-[11px] text-charcoal-muted flex justify-between items-center">
                <span>📍 Natoyolu Caddesi No:8 Mamak / Ankara</span>
                <span className="font-semibold text-charcoal">Otopark ve Kolay Ulaşım</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
