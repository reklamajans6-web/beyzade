import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Halls from './components/Halls';
import Services from './components/Services';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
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
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 flex flex-col font-sans pb-12 sm:pb-0">
      
      {/* Navigation Header */}
      <Navbar onOpenBooking={() => scrollToBooking()} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onOpenBooking={() => scrollToBooking()} />

        {/* 2. About Us / Overview */}
        <AboutUs onOpenBooking={() => scrollToBooking()} />

        {/* 3. Halls & Venues */}
        <Halls onSelectHall={(hallName) => scrollToBooking(hallName, '')} />

        {/* 4. Services */}
        <Services />

        {/* 5. Packages & Catering */}
        <Packages onSelectPackage={(pkgName) => scrollToBooking('', pkgName)} />

        {/* 6. Photo Gallery & Lightbox */}
        <Gallery />

        {/* 7. Interactive Price Quote & Booking Form */}
        <BookingForm
          initialHall={selectedHall}
          initialPackage={selectedPackage}
        />

        {/* 8. Testimonials / Happy Couples */}
        <Testimonials />

        {/* 9. FAQ Section */}
        <Faq />

        {/* 10. Contact & Google Maps */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => scrollToBooking()} />

      {/* Floating Action Buttons */}
      <FloatingWidgets />

    </div>
  );
}
