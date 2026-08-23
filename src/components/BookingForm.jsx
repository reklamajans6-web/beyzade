import React, { useState, useEffect } from 'react';
import { Calendar, Phone, User, Send, CheckCircle2, Clock, MessageCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { salonInfo } from '../data/salonData';

export default function BookingForm({ initialHall = '', initialPackage = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    eventType: 'Düğün',
    hall: initialHall || 'Gold Balo Salonu (400-750 Kişi)',
    guestCount: 450,
    eventDate: '',
    menuType: initialPackage || 'Yemekli Düğün Paketi (Beyaz Et)',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialHall) {
      setFormData((prev) => ({ ...prev, hall: initialHall }));
    }
  }, [initialHall]);

  useEffect(() => {
    if (initialPackage) {
      setFormData((prev) => ({ ...prev, menuType: initialPackage }));
    }
  }, [initialPackage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      confetti({
        particleCount: 100,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#B88B4A', '#18181B', '#E8DFD1', '#9E7638'],
      });
    } catch (err) {
      console.log('Confetti trigger:', err);
    }

    setSubmitted(true);

    const message = `✨ *BEYZADE DÜĞÜN SALONU - TEKLİF & TARİH TALEBİ* ✨
----------------------------------------
👤 *Ad Soyad:* ${formData.fullName}
📞 *Telefon:* ${formData.phone}
💍 *Etkinlik Türü:* ${formData.eventType}
🏛️ *Salon Tercihi:* ${formData.hall}
👥 *Davetli Sayısı:* ${formData.guestCount} Kişi
📅 *Düşünülen Tarih:* ${formData.eventDate || 'Belirtilmedi / Görüşülecek'}
🍽️ *Yemek / Menü:* ${formData.menuType}
📝 *Ek Not:* ${formData.notes || 'Yok'}
----------------------------------------
Web sitesi üzerinden 2026 fiyat teklifi ve tarih uygunluğu almak istiyorum.`;

    const whatsappUrl = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 400);
  };

  return (
    <section id="teklif-al" className="py-24 bg-[#FAF7F2] border-b border-[#E8DFD1]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-champagne block mb-2">
            Hızlı İletişim & Fiyat Teklifi
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight mb-4">
            Size Özel Teklifimizi Hazırlayalım
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed font-normal">
            Özel gününüz için davetli sayısı ve tercih ettiğiniz tarihi iletin; uzman ekibimiz en kısa sürede detaylı teklifinizle sizinle iletişime geçsin.
          </p>
        </div>

        {/* Clean Editorial Form Card */}
        <div className="bg-white p-8 sm:p-12 border border-[#E8DFD1] rounded-sm shadow-sm">
          
          {submitted ? (
            <div className="text-center py-10 space-y-5 animate-in fade-in duration-300">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FAF7F2] text-champagne flex items-center justify-center border border-[#E8DFD1]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-normal text-charcoal">
                Talebiniz Alındı
              </h3>
              <p className="text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed">
                Sayın <strong className="text-charcoal font-semibold">{formData.fullName}</strong>, teklif talebiniz WhatsApp yetkilimize iletildi. En kısa sürede sizinle iletişime geçeceğiz.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                  className="btn-primary text-xs uppercase tracking-wider py-3.5 px-6"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Hemen Ara: {salonInfo.phonePrimary}
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary text-xs uppercase tracking-wider py-3.5 px-6"
                >
                  Yeni Form Doldur
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Ad Soyad & Telefon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                    Adınız & Soyadınız *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Örn: Ahmet Yılmaz"
                      className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm pl-10 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors placeholder:text-stone-400 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                    Telefon Numaranız *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="05XX XXX XX XX"
                      className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm pl-10 pr-4 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors placeholder:text-stone-400 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Etkinlik Türü & Salon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                    Etkinlik Türü
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors font-medium"
                  >
                    <option value="Düğün">Düğün Organizasyonu</option>
                    <option value="Kına Gecesi">Kına Gecesi</option>
                    <option value="Nikah">Nikah Merasimi</option>
                    <option value="Nişan & Söz">Nişan & Söz</option>
                    <option value="Sünnet Düğünü">Sünnet Düğünü</option>
                    <option value="Kurumsal Davet">Kurumsal Davet / Balo</option>
                    <option value="Diğer Özel Kutlama">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                    Tercih Ettiğiniz Salon
                  </label>
                  <select
                    name="hall"
                    value={formData.hall}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors font-medium"
                  >
                    <option value="Gold Balo Salonu (400-750 Kişi)">Gold Balo Salonu (400 – 750 Kişi)</option>
                    <option value="Platin Davet Salonu (300-600 Kişi)">Platin Davet Salonu (300 – 600 Kişi)</option>
                    <option value="Safir Butik & Kına Salonu (250-500 Kişi)">Safir Butik & Kına Salonu (250 – 500 Kişi)</option>
                    <option value="Henüz Karar Vermedim / Öneri İstiyorum">Henüz Karar Vermedim / Öneri İstiyorum</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Davetli Sayısı & Tarih */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                      Tahmini Davetli Sayısı
                    </label>
                    <span className="text-xs font-bold text-charcoal bg-[#FAF7F2] px-2.5 py-1 border border-[#E8DFD1] rounded-sm">
                      {formData.guestCount} Kişi
                    </span>
                  </div>
                  <input
                    type="range"
                    name="guestCount"
                    min="200"
                    max="750"
                    step="25"
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="w-full accent-charcoal bg-stone-200 h-2 rounded-sm cursor-pointer mt-3"
                  />
                  <div className="flex justify-between text-[10px] text-charcoal-light font-medium mt-1">
                    <span>200 Kişi (Safir)</span>
                    <span>450 Kişi (Platin)</span>
                    <span>750 Kişi (Gold)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                    Düşündüğünüz Tarih
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm pl-10 pr-4 py-2.5 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 4: Özel Not */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                  Özel Notunuz veya Sorularınız (Opsiyonel)
                </label>
                <textarea
                  name="notes"
                  rows="2"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Menü tercihi, tarih esnekliği veya sormak istediğiniz sorular..."
                  className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm p-3 text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors placeholder:text-stone-400 resize-none"
                ></textarea>
              </div>

              {/* Response Reassurance */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm flex items-center justify-between text-xs text-charcoal-soft">
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-2 text-champagne shrink-0" />
                  <span>Talebiniz doğrudan <strong>0549 389 08 00</strong> WhatsApp yetkili hattımıza iletilir.</span>
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-primary w-full py-4 text-xs font-semibold uppercase tracking-wider cursor-pointer flex items-center justify-center"
              >
                <Send className="w-4 h-4 mr-2" />
                <span>Tarih Uygunluğunu ve Fiyat Teklifini İste</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
