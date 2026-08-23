import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Calendar, MapPin, Sparkles } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Salonlarımız', href: '#salonlar' },
    { name: 'Hizmetler', href: '#hizmetler' },
    { name: 'Paketler & Menü', href: '#paketler' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Yorumlar', href: '#yorumlar' },
    { name: 'SSS', href: '#sss' },
    { name: 'İletişim & Konum', href: '#iletisim' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Announcement Bar (Light Cream / Gold) */}
      <div className="bg-[#FAF4EB] border-b border-gold-200 text-xs py-2 px-4 text-slate-700 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-slate-700">
              <MapPin className="w-3.5 h-3.5 mr-1 text-gold-600" />
              {salonInfo.address} ({salonInfo.locationHint})
            </span>
            <span className="text-gold-300">|</span>
            <span className="text-slate-600">
              Çalışma Saatleri: <strong className="text-slate-900 font-semibold">{salonInfo.workingHours}</strong>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
              className="flex items-center text-gold-700 hover:text-gold-900 transition-colors font-semibold"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-gold-600" />
              {salonInfo.phonePrimary}
            </a>
            <a 
              href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent('Merhaba, Wedding Halls Beyzade hakkında bilgi ve teklif almak istiyorum.')}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center text-emerald-700 hover:text-emerald-800 transition-colors font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1" />
              WhatsApp Hızlı Destek
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation (Frosted White & Gold Accent) */}
      <nav 
        className={`fixed top-0 md:top-auto left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-gold-200' 
            : 'bg-white/80 backdrop-blur-sm py-4 border-b border-gold-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a href="#" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full border border-gold-400/60 bg-gold-50 flex items-center justify-center text-gold-600 group-hover:scale-105 group-hover:border-gold-500 shadow-sm transition-all">
                <Sparkles className="w-5 h-5 text-gold-500" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-gold-gradient uppercase leading-tight">
                  Wedding Halls
                </span>
                <span className="text-[10px] tracking-[0.25em] text-slate-600 uppercase font-bold">
                  Beyzade Davet & Balo
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-semibold text-slate-700 hover:text-gold-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-500 hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="hidden sm:flex items-center space-x-3">
              <a
                href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                className="flex items-center px-3.5 py-2 rounded-lg btn-outline-gold text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5 mr-1.5 text-gold-600" />
                {salonInfo.phonePrimary}
              </a>
              <button
                onClick={onOpenBooking}
                className="flex items-center px-4 py-2.5 rounded-lg btn-gold text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                Teklif Al
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={onOpenBooking}
                className="px-3 py-1.5 rounded-md btn-gold text-xs font-bold sm:hidden"
              >
                Teklif Al
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-gold-600 bg-gold-50 border border-gold-200 focus:outline-none"
                aria-label="Menüyü Aç"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/98 border-b border-gold-200 px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl shadow-xl animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3 py-2.5 rounded-lg text-slate-700 hover:bg-gold-50 hover:text-gold-700 font-semibold text-sm transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
              <a
                href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                className="flex items-center justify-center w-full py-3 rounded-lg btn-outline-gold text-sm font-bold"
              >
                <Phone className="w-4 h-4 mr-2 text-gold-600" />
                Hemen Ara: {salonInfo.phonePrimary}
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="flex items-center justify-center w-full py-3 rounded-lg btn-gold text-sm font-bold uppercase tracking-wider"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Ücretsiz Fiyat Teklifi Al
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
