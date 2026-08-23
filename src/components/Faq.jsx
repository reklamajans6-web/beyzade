import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { faqData } from '../data/salonData';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="sss" className="py-24 bg-[#FAF8F5] relative border-t border-gold-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-gold-700 text-xs sm:text-sm font-bold tracking-widest uppercase mb-3 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            <HelpCircle className="w-4 h-4 text-gold-500" />
            <span>Merak Edilenler</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 mb-4">
            Sıkça Sorulan <span className="text-gold-gradient">Sorular</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Düğün ve organizasyon sürecinizle ilgili en çok merak edilen konuların yanıtlarını derledik.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gold-200 shadow-sm overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-6 text-left flex justify-between items-center space-x-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-serif text-lg sm:text-xl font-bold text-slate-900 group-hover:text-gold-700">
                    {item.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-gold-50 border border-gold-300 flex items-center justify-center text-gold-700 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-gold-500 text-slate-950 border-gold-500' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                    <p className="mt-3">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
