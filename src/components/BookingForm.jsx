import React, { useState, useEffect } from 'react';
import { Calendar, Users, Phone, User, MessageSquare, Sparkles, Send, CheckCircle2, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { salonInfo } from '../data/salonData';

export default function BookingForm({ initialHall = '', initialPackage = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    eventType: 'Düğün & Nikah Merasimi',
    hall: initialHall || 'Grand Beyzade Balo Salonu (1000 Kişilik)',
    guestCount: 500,
    eventDate: '',
    menuType: initialPackage || 'Yemekli Gala Menüsü',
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

    // Trigger confetti celebration
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FFF4CC', '#C5832B', '#E5A93C'],
      });
    } catch (err) {
      console.log('Confetti error:', err);
    }

    setSubmitted(true);

    // Format WhatsApp message
    const message = `✨ *WEDDING HALLS BEYZADE - YENİ TEKLİF TALEBİ* ✨
--------------------------------
👤 *İsim Soyisim:* ${formData.fullName}
📞 *Telefon:* ${formData.phone}
💍 *Etkinlik Türü:* ${formData.eventType}
🏛️ *Tercih Edilen Salon:* ${formData.hall}
👥 *Tahmini Davetli:* ${formData.guestCount} Kişi
📅 *Tahmini Tarih:* ${formData.eventDate || 'Görüşülecek'}
🍽️ *Menü Tercihi:* ${formData.menuType}
📝 *Özel Not:* ${formData.notes || 'Yok'}
--------------------------------
Web sitesi üzerinden randevu ve fiyat teklifi almak istiyorum.`;

    const whatsappUrl = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp in new tab after brief delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 600);
  };

  return (
    <section id="teklif-al" className="py-24 bg-[#FAF8F5] relative">
      
      {/* Decorative Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gold-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>Hızlı & Kolay Rezervasyon</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Ücretsiz <span className="text-gold-gradient">Fiyat Teklifi & Randevu</span> Alın
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Formu doldurun, organizasyon uzmanımız en geç <strong>15 dakika içinde</strong> sizinle iletişime geçerek özel fiyat teklifinizi ve güncel salon müsaitlik durumunu iletsin.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gold-300 shadow-xl">
          
          {submitted ? (
            <div className="text-center py-10 space-y-6 animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center border-2 border-emerald-500">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-slate-900">
                Talebiniz Başarıyla Alındı!
              </h3>
              <p className="text-slate-700 max-w-md mx-auto text-sm sm:text-base">
                Sayın <strong className="text-gold-800 font-bold">{formData.fullName}</strong>, teklif detaylarınız WhatsApp üzerinden yetkilimize iletildi. Yetkilimiz en kısa sürede sizinle iletişime geçecektir.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                  className="px-6 py-3.5 rounded-xl btn-gold text-sm font-bold uppercase tracking-wider flex items-center justify-center"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Hemen Ara: {salonInfo.phonePrimary}
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3.5 rounded-xl btn-outline-gold text-sm font-bold"
                >
                  Yeni Teklif Formu Doldur
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Adınız & Soyadınız *
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Örn: Ahmet Yılmaz"
                      className="w-full bg-[#FAF8F5] border border-slate-300 rounded-xl pl-11 pr-4 py-3.5 text-slate-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Telefon Numaranız *
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Örn: 05XX XXX XX XX"
                      className="w-full bg-[#FAF8F5] border border-slate-300 rounded-xl pl-11 pr-4 py-3.5 text-slate-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Event Type & Hall Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Etkinlik / Organizasyon Türü
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-[#FAF8F5] border border-slate-300 rounded-xl px-4 py-3.5 text-slate-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all font-medium"
                  >
                    <option value="Düğün & Nikah Merasimi">Düğün & Nikah Merasimi</option>
                    <option value="Kına Gecesi & Bekarlığa Veda">Kına Gecesi & Bekarlığa Veda</option>
                    <option value="Nişan & Söz Töreni">Nişan & Söz Töreni</option>
                    <option value="Sünnet Düğünü">Sünnet Düğünü</option>
                    <option value="Mezuniyet & Balo">Mezuniyet & Balo</option>
                    <option value="Kurumsal Davet & Yemek">Kurumsal Davet & Yemek</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Tercih Ettiğiniz Salon
                  </label>
                  <select
                    name="hall"
                    value={formData.hall}
                    onChange={handleChange}
                    className="w-full bg-[#FAF8F5] border border-slate-300 rounded-xl px-4 py-3.5 text-slate-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all font-medium"
                  >
                    <option value="Grand Beyzade Balo Salonu (1000 Kişilik)">Grand Beyzade Balo Salonu (1000 Kişilik)</option>
                    <option value="Gold Davet & Nikah Salonu (700 Kişilik)">Gold Davet & Nikah Salonu (700 Kişilik)</option>
                    <option value="Kına & Butik Konsept Salon (450 Kişilik)">Kına & Butik Konsept Salon (450 Kişilik)</option>
                    <option value="Henüz Karar Vermedim / Öneri İstiyorum">Henüz Karar Vermedim / Öneri İstiyorum</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Guest Count Slider & Event Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Tahmini Davetli Sayısı
                    </label>
                    <span className="text-sm font-bold text-gold-900 bg-gold-100 px-3 py-0.5 rounded-lg border border-gold-300">
                      {formData.guestCount} Kişi
                    </span>
                  </div>
                  <input
                    type="range"
                    name="guestCount"
                    min="100"
                    max="1000"
                    step="50"
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="w-full accent-gold-600 bg-slate-200 h-2.5 rounded-lg cursor-pointer mt-3"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 font-semibold mt-1">
                    <span>100 Kişi</span>
                    <span>500 Kişi</span>
                    <span>1000 Kişi</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Düşündüğünüz Tarih
                  </label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full bg-[#FAF8F5] border border-slate-300 rounded-xl pl-11 pr-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Row 4: Menu Choice & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Menü / İkram Tercihi
                  </label>
                  <select
                    name="menuType"
                    value={formData.menuType}
                    onChange={handleChange}
                    className="w-full bg-[#FAF8F5] border border-slate-300 rounded-xl px-4 py-3.5 text-slate-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all font-medium"
                  >
                    <option value="Yemekli Gala Paketi (Et / Tavuk Menü)">Yemekli Gala Paketi (Kırmızı / Beyaz Et)</option>
                    <option value="Kokteyl & İkram Paketi (Pasta / Kuruyemiş)">Kokteyl & İkram Paketi</option>
                    <option value="Özel Kına & Nişan Paketi">Özel Kına & Nişan Paketi</option>
                    <option value="Yalnızca Salon Kiralama / Özel Menü">Yalnızca Salon Kiralama / Özel Menü</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Özel İstekler veya Notunuz
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                    <textarea
                      name="notes"
                      rows="2"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Eklemek istediğiniz özel detaylar..."
                      className="w-full bg-[#FAF8F5] border border-slate-300 rounded-xl pl-11 pr-4 py-2.5 text-slate-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-200 transition-all placeholder:text-slate-400 resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Fast Response Guarantee */}
              <div className="p-3.5 rounded-xl bg-gold-50 border border-gold-300 flex items-center justify-between text-xs text-slate-700">
                <span className="flex items-center font-medium">
                  <Clock className="w-4 h-4 mr-2 text-gold-600 shrink-0" />
                  <strong>Hızlı Geri Dönüş:</strong> Formunuz doğrudan 0549 389 08 00 WhatsApp hattımıza yönlendirilir.
                </span>
                <span className="hidden sm:inline font-bold text-gold-900 bg-gold-100 px-2.5 py-0.5 rounded border border-gold-300">
                  %100 Ücretsiz Teklif
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl btn-gold text-sm sm:text-base font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-gold-glow cursor-pointer"
              >
                <Send className="w-5 h-5" />
                <span>Teklif İsteğini Gönder & WhatsApp'tan Bağlan</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
