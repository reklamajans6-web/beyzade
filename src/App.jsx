import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Halls from './components/Halls';
import AboutUs from './components/AboutUs';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWidgets from './components/FloatingWidgets';

export default function App() {
  const [selectedHall, setSelectedHall] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('');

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
      <Navbar onOpenBooking={() => scrollToBooking()} />

      {/* Main Page Content */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={() => scrollToBooking()} />

        {/* 2. Halls & Venues (Asymmetrical Editorial Showcase) */}
        <Halls onSelectHall={(hallName) => scrollToBooking(hallName, '')} />

        {/* 3. Why Beyzade? (6 Pillar Minimalist Hairline Grid) */}
        <AboutUs onOpenBooking={() => scrollToBooking()} />

        {/* 4. Packages & Catering Menus */}
        <Packages onSelectPackage={(pkgName) => scrollToBooking('', pkgName)} />

        {/* 5. Editorial Photo Gallery & Lightbox */}
        <Gallery />

        {/* 6. Google Reviews & Social Proof */}
        <Testimonials />

        {/* 7. Online Reservation & Quote Request Form */}
        <BookingForm
          initialHall={selectedHall}
          initialPackage={selectedPackage}
        />

        {/* 8. Frequently Asked Questions */}
        <Faq />

        {/* 9. Location, Details & Google Maps */}
        <Contact />
      </main>

      {/* Editorial Luxury Footer */}
      <Footer onOpenBooking={() => scrollToBooking()} />

      {/* Sticky WhatsApp & Mobile Action Bar */}
      <FloatingWidgets />

    </div>
  );
}
