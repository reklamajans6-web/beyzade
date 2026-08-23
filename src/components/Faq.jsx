import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Calendar } from 'lucide-react';
import { faqData } from '../data/salonData';

export default function Faq({ onOpenDateModal }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="sss" className="py-24 bg-white border-b border-[#E8DFD1]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 text-xs font-semibold uppercase tracking-widest text-champagne mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Merak Edilenler</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal tracking-tight mb-4">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed font-normal">
            Düğün, kına ve davet organizasyon sürecinizle ilgili en çok merak edilen konuların yanıtları.
          </p>
        </div>

        {/* Minimal Editorial Accordion */}
        <div className="border-t border-[#E8DFD1]">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-[#E8DFD1] transition-colors"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-6 text-left flex justify-between items-center space-x-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-serif text-lg sm:text-xl font-normal text-charcoal">
                    {item.q}
                  </span>
                  <div className={`w-7 h-7 rounded-full border border-[#E8DFD1] flex items-center justify-center text-charcoal-muted shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-charcoal text-white border-charcoal' : ''
                  }`}>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-6 pr-8 text-sm sm:text-base text-charcoal-muted leading-relaxed font-normal animate-in fade-in duration-200">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Reassurance */}
        <div className="mt-12 text-center">
          <p className="text-xs text-charcoal-muted mb-3 font-normal">
            Başka bir sorunuz veya tarihlerle ilgili özel bir durumunuz mu var?
          </p>
          <button
            onClick={onOpenDateModal}
            className="btn-secondary text-xs uppercase tracking-wider py-3 px-6 cursor-pointer inline-flex items-center"
          >
            <Calendar className="w-3.5 h-3.5 mr-2" />
            <span>Tarih Müsaitliğini Sorun</span>
          </button>
        </div>

      </div>
    </section>
  );
}
