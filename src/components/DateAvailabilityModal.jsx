import React, { useState } from 'react';
import { X, Calendar, Phone, User, Send, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { salonInfo } from '../data/salonData';

export default function DateAvailabilityModal({ isOpen, onClose, initialEventType = 'Düğün' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    eventType: initialEventType,
    eventDate: '',
    guestCount: '400-500 Kişi',
    menuChoice: 'Yemekli Menü',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#B88B4A', '#18181B', '#E8DFD1'],
      });
    } catch (err) {
      console.log('Confetti error:', err);
    }

    setSubmitted(true);

    const message = `✨ *BEYZADE DÜĞÜN SALONU - TARİH UYGUNLUĞU VE FİYAT TALEBİ* ✨
----------------------------------------
👤 *Ad Soyad:* ${formData.fullName}
📞 *Telefon:* ${formData.phone}
💍 *Etkinlik Türü:* ${formData.eventType}
📅 *Düşünülen Tarih:* ${formData.eventDate || 'Görüşülecek'}
👥 *Tahmini Kişi Sayısı:* ${formData.guestCount}
🍽️ *Yemek / İkram Tercihi:* ${formData.menuChoice}
📝 *Ek Not:* ${formData.notes || 'Yok'}
----------------------------------------
Web sitesi üzerinden 2026 sezonu tarih müsaitliği ve fiyat teklifi almak istiyorum.`;

    const whatsappUrl = `https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-xl bg-white border border-[#E8DFD1] rounded-sm shadow-2xl p-6 sm:p-10 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-stone-400 hover:text-charcoal p-1.5 rounded-sm transition-colors cursor-pointer"
          aria-label="Kapat"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4 animate-in fade-in duration-200">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#FAF7F2] text-champagne flex items-center justify-center border border-[#E8DFD1]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal">
              Talebiniz Alındı
            </h3>
            <p className="text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed">
              Sayın <strong className="text-charcoal font-semibold">{formData.fullName}</strong>, tarih uygunluğu talebiniz WhatsApp yetkilimize iletildi. En kısa sürede sizinle iletişime geçeceğiz.
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                className="btn-primary text-xs uppercase tracking-wider py-3 px-6"
              >
                <Phone className="w-4 h-4 mr-2" />
                Hemen Ara: {salonInfo.phonePrimary}
              </a>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="btn-secondary text-xs uppercase tracking-wider py-3 px-6"
              >
                Pencereyi Kapat
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6 pr-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-champagne block mb-1">
                2026 Sezonu Rezervasyon & Fiyat
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal">
                Tarih Uygunluğunu Sorun
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-muted mt-1 font-normal">
                Düşündüğünüz tarihi ve davetli sayınızı belirtin; salon müsaitliğini ve indirimli paket teklifinizi iletelim.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Row 1: Etkinlik Türü & Tarih */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                    Etkinlik Türü *
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors font-medium"
                  >
                    <option value="Düğün">Düğün Organizasyonu</option>
                    <option value="Kına Gecesi">Kına Gecesi</option>
                    <option value="Nikah">Nikah Merasimi</option>
                    <option value="Nişan & Söz">Nişan & Söz Töreni</option>
                    <option value="Sünnet Düğünü">Sünnet Düğünü</option>
                    <option value="Kurumsal Davet">Kurumsal Davet / Balo</option>
                    <option value="Diğer Özel Kutlama">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                    Düşündüğünüz Tarih *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="eventDate"
                      required
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm pl-9 pr-3 py-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Davetli Sayısı & Yemek Tercihi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                    Tahmini Kişi Sayısı *
                  </label>
                  <select
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors font-medium"
                  >
                    <option value="200-300 Kişi">200 – 300 Kişi (Safir Salon)</option>
                    <option value="300-400 Kişi">300 – 400 Kişi (Platin Salon)</option>
                    <option value="400-500 Kişi">400 – 500 Kişi</option>
                    <option value="500-650 Kişi">500 – 650 Kişi (Gold Balo)</option>
                    <option value="650-750+ Kişi">650 – 750+ Kişi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                    Yemek / İkram Tercihi
                  </label>
                  <select
                    name="menuChoice"
                    value={formData.menuChoice}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm px-3.5 py-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors font-medium"
                  >
                    <option value="Yemekli Menü (Beyaz Et)">Yemekli Menü (Beyaz Et)</option>
                    <option value="Yemekli Menü (Kırmızı Et)">Yemekli Menü (Kırmızı Et)</option>
                    <option value="Kokteyl & Pasta Menüsü">Kokteyl & Pasta Menüsü</option>
                    <option value="Özel Kına İkramı">Özel Kına İkramı</option>
                    <option value="Henüz Karar Vermedim">Henüz Karar Vermedim</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Ad Soyad & Telefon */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                    Adınız & Soyadınız *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Örn: Ahmet Yılmaz"
                      className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm pl-9 pr-3 py-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors placeholder:text-stone-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                    Telefon Numaranız *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="05XX XXX XX XX"
                      className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm pl-9 pr-3 py-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors placeholder:text-stone-400"
                    />
                  </div>
                </div>
              </div>

              {/* Ek Not */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                  Ek Not veya Sorunuz (Opsiyonel)
                </label>
                <textarea
                  name="notes"
                  rows="2"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Sormak istediğiniz detaylar veya özel istekler..."
                  className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm p-3 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-charcoal transition-colors placeholder:text-stone-400 resize-none"
                ></textarea>
              </div>

              {/* Response Note */}
              <div className="p-3 bg-[#FAF7F2] border border-[#E8DFD1] rounded-sm flex items-center justify-between text-xs text-charcoal-soft">
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-2 text-champagne shrink-0" />
                  <span>Bilgileriniz doğrudan <strong>0549 389 08 00</strong> WhatsApp hattına iletilir.</span>
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-primary w-full py-3.5 text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                <Send className="w-4 h-4 mr-2 inline" />
                <span>Tarih Uygunluğunu Sorgula</span>
              </button>

            </form>
          </div>
        )}

      </div>

    </div>
  );
}
