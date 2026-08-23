import React from 'react';
import { Check, Sparkles, MapPin, Award } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function AboutUs({ onOpenBooking }) {
  const highlights = [
    "Tamamen kolonsuz, yüksek tavanlı ve kesintisiz görüş sağlayan ferah mimari",
    "Gelişmiş havalandırma, iklimlendirme ve son teknoloji yangın güvenlik sistemleri",
    "Geniş dans pisti, lazer & robot ışık gösterileri ve profesyonel ses akustiği",
    "Usta aşçılarımızın elinden çıkan zengin yemekli ve kokteyl menü alternatifleri",
    "Gelin ve damada özel VIP hazırlık ve dinlenme süiti",
    "Merkezi Natoyolu konumu, konuklara özel otopark alanı ve profesyonel vale"
  ];

  return (
    <section id="hakkimizda" className="py-20 bg-white relative overflow-hidden border-t border-gold-100">
      
      {/* Decorative Gold Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story and Details */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
              <Sparkles className="w-4 h-4 text-gold-500" />
              <span>Wedding Halls Beyzade Ayrıcalığı</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
              Ankara Mamak'ta <span className="text-gold-gradient">Zarafet ve Lüksün</span> Buluşma Noktası
            </h2>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              <strong className="text-slate-900 font-semibold">Wedding Halls Beyzade (Beyzade Nikah & Balo Salonları)</strong> olarak, hayatınızın en kıymetli gününü büyüleyici bir masala dönüştürmek için hizmetinizdeyiz. 
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              General Zeki Doğan Mahallesi, Natoyolu Caddesi No: 8 adresindeki merkezi konumumuzda, <strong>500 kişiden 1000 kişiye kadar</strong> davetli kapasitemiz, kolonsuz modern salon mimarimiz ve kusursuz servis standartlarımızla Ankara'nın en çok tercih edilen davet mekanları arasında yer alıyoruz.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start space-x-2.5 text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center shrink-0 mt-0.5 border border-gold-300">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Quote / Action button */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-xl btn-gold text-sm font-bold uppercase tracking-wider shadow-gold-glow cursor-pointer"
              >
                Bizimle İletişime Geçin
              </button>

              <div className="flex items-center space-x-3 text-xs sm:text-sm text-slate-600 border-l border-slate-300 pl-4">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0" />
                <span className="font-medium">İş Bankası Mamak Şubesi Yanı / Natoyolu</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Photo */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-gold-300 shadow-xl group">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                  alt="Beyzade Düğün Salonu Masalar"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-gold-300 shadow-lg">
                  <p className="text-slate-900 font-serif text-lg font-bold">Unutulmaz Anılar İçin...</p>
                  <p className="text-xs text-slate-600">Hayal ettiğiniz konsept süslemeler ve özel masa tasarımları.</p>
                </div>
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 bg-white p-4 sm:p-5 rounded-2xl border border-gold-300 shadow-xl flex items-center space-x-4 max-w-xs animate-float">
                <div className="w-12 h-12 rounded-xl bg-gold-100 border border-gold-300 flex items-center justify-center text-gold-700">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">15+ Yıl</div>
                  <div className="text-xs text-slate-700 font-semibold">Kusursuz Hizmet Güvencesi</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
