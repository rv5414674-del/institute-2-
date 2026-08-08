import React from 'react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { Phone, MessageCircle, FileText } from 'lucide-react';

interface StickyMobileBarProps {
  onOpenEnquiryModal: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenEnquiryModal }) => {
  const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Apex Institute Kanpur, I want to enquire regarding admissions for Class 9-12 / JEE / NEET."
  )}`;

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 p-2 shadow-2xl flex items-center gap-2"
      id="sticky-mobile-bottom-bar"
    >
      {/* Call Button */}
      <a
        href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
        className="flex-1 h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-98"
        id="sticky-mobile-call-btn"
      >
        <Phone className="w-4 h-4 text-blue-400" />
        <span>Call</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-98"
        id="sticky-mobile-whatsapp-btn"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>

      {/* Enquire Button */}
      <button
        onClick={onOpenEnquiryModal}
        className="flex-1 h-12 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors active:scale-98 cursor-pointer shadow-xs"
        id="sticky-mobile-enquire-btn"
      >
        <FileText className="w-4 h-4 text-amber-400" />
        <span>Enquire</span>
      </button>
    </div>
  );
};
