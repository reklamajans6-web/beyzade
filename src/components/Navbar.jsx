import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ArrowRight, MapPin, Calendar } from 'lucide-react';
import { salonInfo } from '../data/salonData';

export default function Navbar({ onOpenDateModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Salonlarımız', href: '#salonlar' },
    { name: 'Hizmetler', href: '#hizmetler' },
    { name: 'Paketler & Fiyat', href: '#paketler' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Yorumlar', href: '#yorumlar' },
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
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      
      {/* Top Utility Bar */}
      <div className="bg-[#18181B] text-[#D4D4D8] text-xs py-2 px-4 border-b border-stone-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-wide">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-stone-300">
              <MapPin className="w-3.5 h-3.5 mr-1.5 text-champagne" />
              {salonInfo.address}
            </span>
            <span className="text-stone-600">|</span>
            <span className="text-stone-400">
              {salonInfo.workingHours}
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <a 
              href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
              className="text-stone-200 hover:text-champagne transition-colors font-medium flex items-center"
            >
              <Phone className="w-3 h-3 mr-1.5 text-champagne" />
              {salonInfo.phonePrimary}
            </a>
            <span className="text-stone-600">|</span>
            <a 
              href={`https://wa.me/${salonInfo.whatsappNumber}?text=${encodeURIComponent('Merhaba, Beyzade Düğün Salonu için bilgi ve tarih müsaitliği almak istiyorum.')}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="text-stone-300 hover:text-white transition-colors"
            >
              WhatsApp Danışma
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#E8DFD1] py-3.5' 
            : 'bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-[#E8DFD1] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Logo - Editorial Typography */}
            <a href="#" className="flex flex-col group">
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wider text-charcoal leading-none group-hover:text-champagne transition-colors">
                BEYZADE
              </span>
              <span className="text-[9px] tracking-mega text-charcoal-muted uppercase font-medium mt-1">
                Nikah & Balo Salonları
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft hover:text-champagne transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-champagne hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Header Right CTAs */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                className="text-xs font-semibold text-charcoal hover:text-champagne transition-colors py-2"
              >
                {salonInfo.phonePrimary}
              </a>
              <button
                onClick={onOpenDateModal}
                className="btn-primary py-2.5 px-5 text-xs font-semibold tracking-wider uppercase cursor-pointer flex items-center"
              >
                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                <span>Tarih Uygunluğunu Sor</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center space-x-3">
              <button
                onClick={onOpenDateModal}
                className="btn-primary py-2 px-3.5 text-xs font-semibold sm:hidden"
              >
                Tarih Sor
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-charcoal hover:text-champagne focus:outline-none"
                aria-label="Menü"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF7F2] border-b border-[#E8DFD1] px-6 py-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-semibold text-charcoal hover:text-champagne py-1.5 border-b border-stone-200/60"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col space-y-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDateModal();
                }}
                className="btn-primary w-full text-center py-3 text-xs uppercase tracking-wider font-semibold flex items-center justify-center cursor-pointer"
              >
                <Calendar className="w-4 h-4 mr-2" />
                <span>Tarih Uygunluğunu Sor</span>
              </button>
              <a
                href={`tel:${salonInfo.phonePrimary.replace(/\s/g, '')}`}
                className="btn-secondary w-full text-center py-3 text-xs uppercase tracking-wider font-semibold"
              >
                <Phone className="w-4 h-4 mr-2 inline text-champagne" />
                Hemen Ara: {salonInfo.phonePrimary}
              </a>
            </div>
          </div>
        )}

      </nav>
    </header>
  );
}
