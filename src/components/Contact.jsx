import React from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Sparkles } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function Contact() {
  return (
    <section id="iletisim" className="py-24 bg-white relative border-t border-gold-100">
      
      {/* Decorative Gold Elements */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-gold-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>Merkezi Konum & Kolay Ulaşım</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            İletişim & <span className="text-gold-gradient">Ulaşım Bilgileri</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Ankara Mamak Natoyolu Caddesi üzerindeki mekanımızı dilediğiniz zaman ziyaret edebilir, salonlarımızı yakından görebilirsiniz.
          </p>
        </div>

        {/* 2-Column Layout: Contact Cards & Google Maps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-gold-200 hover:border-gold-400 hover:shadow-md transition-all">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-700 flex items-center justify-center shrink-0 border border-gold-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-900 mb-1">Açık Adres</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {salonInfo.address}
                  </p>
                  <p className="text-xs text-gold-700 font-bold mt-1">
                    📍 {salonInfo.locationHint}
                  </p>
                  <a
                    href={salonInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-bold text-gold-700 hover:text-gold-900 mt-3 underline uppercase tracking-wider"
                  >
                    <span>Google Haritalarda Aç</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Phone Numbers Card */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-gold-200 hover:border-gold-400 hover:shadow-md transition-all">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">Telefon & WhatsApp</h3>
                  
                  {/* Primary Mobile / WhatsApp */}
                  <div className="mb-3 p-3 rounded-xl bg-white border border-gold-300 shadow-sm">
                    <span className="text-[11px] text-gold-700 font-bold uppercase tracking-wider block mb-0.5">
                      Doğrudan İletişim / WhatsApp Hattı:
                    </span>
                    <a
                      href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                      className="text-lg font-serif font-bold text-slate-900 hover:text-gold-700 transition-colors flex items-center justify-between"
                    >
                      <span>{salonInfo.phonePrimary}</span>
                      <span className="text-xs btn-gold px-2.5 py-1 rounded font-sans font-bold">Hemen Ara</span>
                    </a>
                  </div>

                  {/* Landline Numbers */}
                  <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    <div className="flex justify-between items-center py-1 border-b border-gold-100">
                      <span>Sabit Hat 1:</span>
                      <a href={`tel:${salonInfo.phoneLandline1.replace(/\s/g, '')}`} className="font-bold text-slate-900 hover:text-gold-700">
                        {salonInfo.phoneLandline1}
                      </a>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-gold-100">
                      <span>Sabit Hat 2:</span>
                      <a href={`tel:${salonInfo.phoneLandline2.replace(/\s/g, '')}`} className="font-bold text-slate-900 hover:text-gold-700">
                        {salonInfo.phoneLandline2}
                      </a>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span>Sabit Hat 3:</span>
                      <a href={`tel:${salonInfo.phoneLandline3.replace(/\s/g, '')}`} className="font-bold text-slate-900 hover:text-gold-700">
                        {salonInfo.phoneLandline3}
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Working Hours & Info */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-gold-200 hover:border-gold-400 hover:shadow-md transition-all">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 border border-amber-300">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-900 mb-1">Ziyaret & Çalışma Saatleri</h3>
                  <p className="text-slate-700 text-sm font-medium">
                    {salonInfo.workingHours}
                  </p>
                  <p className="text-xs text-slate-600 mt-2">
                    Hafta sonları ve hafta içi randevu alarak salonlarımızı bizzat gezebilir, çay & kahve eşliğinde detayları görüşebilirsiniz.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Card */}
          <div className="lg:col-span-7 h-full">
            <div className="bg-[#FAF8F5] p-4 rounded-3xl border border-gold-300 shadow-xl overflow-hidden flex flex-col h-full min-h-[500px]">
              
              {/* Maps Top Bar */}
              <div className="flex justify-between items-center px-4 py-3 border-b border-gold-200 mb-4 bg-white rounded-xl">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs sm:text-sm font-bold text-slate-900">
                    Wedding Halls Beyzade Konumu
                  </span>
                </div>
                <a
                  href={salonInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-md"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Yol Tarifi Al</span>
                </a>
              </div>

              {/* Embedded Interactive Map */}
              <div className="relative flex-1 w-full rounded-2xl overflow-hidden border border-gold-200 bg-white">
                <iframe
                  title="Wedding Halls Beyzade Google Maps Konumu"
                  src="https://maps.google.com/maps?q=39.9230277,32.9037957&hl=tr&z=17&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>

              {/* Bottom Quick Directions Note */}
              <div className="mt-4 px-4 py-3 rounded-xl bg-white border border-gold-200 flex items-center justify-between text-xs text-slate-700 font-medium">
                <span>📍 Natoyolu Caddesi No:8 Mamak / Ankara</span>
                <span className="text-gold-700 font-bold">Otopark ve Vale Mevcuttur</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
