import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Halls from './components/Halls';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';
import DateAvailabilityModal from './components/DateAvailabilityModal';

export default function App() {
  const [selectedHall, setSelectedHall] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('');
  const [isDateModalOpen, setIsDateModalOpen] = useState(false);
  const [modalEventType, setModalEventType] = useState('Düğün');

  const openDateModal = (eventType = 'Düğün') => {
    setModalEventType(eventType);
    setIsDateModalOpen(true);
  };

  const scrollToBooking = (hallName = '', packageName = '') => {
    if (hallName) setSelectedHall(hallName);
    if (packageName) setSelectedPackage(packageName);

    const bookingSection = document.querySelector('#teklif-al');
    if (bookingSection) {
      const navOffset = 80;
      const elementPosition = bookingSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-charcoal flex flex-col font-sans pb-16 sm:pb-0">
      
      {/* Editorial Navigation */}
      <Navbar onOpenDateModal={() => openDateModal('Düğün')} />

      {/* Main Page Content */}
      <main className="flex-grow">
        {/* 1. Hero Section + Trust Indicators Strip */}
        <Hero onOpenDateModal={() => openDateModal('Düğün')} />

        {/* 2. Halls & Venues (Gold, Platin, Safir Salons) */}
        <Halls onSelectHall={(hallName) => {
          setSelectedHall(hallName);
          openDateModal('Düğün');
        }} />

        {/* 3. Event Services (Benefit-Oriented Düğün, Kına, Nikah, Nişan, Özel Davet) */}
        <Services onSelectService={(srvTitle) => openDateModal(srvTitle)} />

        {/* 4. Why Beyzade? (6 Pillar Minimalist Hairline Grid) */}
        <AboutUs onOpenBooking={() => openDateModal('Düğün')} />

        {/* 5. Packages & Catering Menus with Transparent Pricing */}
        <Packages onSelectPackage={(pkgName) => {
          setSelectedPackage(pkgName);
          openDateModal(pkgName);
        }} />

        {/* 6. Editorial Photo Gallery, Lightbox & "Bu Mekanı Görmek İstiyorum" CTA */}
        <Gallery onOpenDateModal={() => openDateModal('Salon Randevusu')} />

        {/* 7. Real Guest Reviews & Instagram Social Proof */}
        <Testimonials />

        {/* 8. Online Quote Request Form */}
        <BookingForm
          initialHall={selectedHall}
          initialPackage={selectedPackage}
        />

        {/* 9. Frequently Asked Questions */}
        <Faq onOpenDateModal={() => openDateModal('Düğün')} />

        {/* 10. Location, Details & Google Maps */}
        <Contact />
      </main>

      {/* Corporate Luxury Footer */}
      <Footer onOpenDateModal={() => openDateModal('Düğün')} />

      {/* Sticky WhatsApp & Mobile Action Bar */}
      <FloatingWidgets onOpenDateModal={() => openDateModal('Düğün')} />

      {/* Date Availability & Lead Modal */}
      <DateAvailabilityModal
        isOpen={isDateModalOpen}
        onClose={() => setIsDateModalOpen(false)}
        initialEventType={modalEventType}
      />

    </div>
  );
}
