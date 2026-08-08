import React from 'react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { Phone, MessageCircle, Mail, MapPin, Clock, ExternalLink, Navigation, Building2 } from 'lucide-react';

interface ContactSectionProps {
  onOpenEnquiryModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEnquiryModal }) => {
  const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Apex Institute Kanpur, I want to visit the Kakadeo center and enquire about admissions."
  )}`;

  return (
    <section className="py-12 md:py-16 bg-white" id="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-blue-700" /> Center Location & Contact Details
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Visit Our Kakadeo Center in Kanpur
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Parents and students are welcome to visit our Kakadeo classroom campus for direct counseling, batch timing selection, and meeting our faculty members.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Details Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            
            <div className="border-b border-slate-800 pb-4">
              <span className="text-amber-400 text-xs font-extrabold uppercase tracking-wider block">
                Official Contact Directory
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                {INSTITUTE_INFO.name}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Kanpur's Premier Classroom Coaching Center
              </p>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30 shrink-0 mt-1">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Campus Address
                </span>
                <p className="text-sm font-semibold text-white leading-snug">
                  {INSTITUTE_INFO.address.full}
                </p>
                <p className="text-xs text-amber-300 font-medium">
                  Landmark: {INSTITUTE_INFO.address.landmark}
                </p>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30 shrink-0 mt-1">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Phone Support
                </span>
                <div className="space-y-0.5">
                  <a
                    href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
                    className="text-sm font-bold text-slate-100 hover:text-blue-400 block transition-colors"
                  >
                    {INSTITUTE_INFO.contact.primaryPhone} (Primary Desk)
                  </a>
                  <a
                    href={`tel:${INSTITUTE_INFO.contact.secondaryPhone.replace(/\s+/g, '')}`}
                    className="text-xs text-slate-300 hover:text-blue-400 block transition-colors"
                  >
                    {INSTITUTE_INFO.contact.secondaryPhone} (Kanpur Office)
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-emerald-600/30 text-emerald-300 rounded-xl border border-emerald-500/30 shrink-0 mt-1">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  WhatsApp Admission Desk
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-emerald-300 hover:text-emerald-200 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{INSTITUTE_INFO.contact.displayWhatsapp}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-purple-600/20 text-purple-400 rounded-xl border border-purple-500/30 shrink-0 mt-1">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Email Desk
                </span>
                <a
                  href={`mailto:${INSTITUTE_INFO.contact.email}`}
                  className="text-sm font-semibold text-slate-200 hover:text-white transition-colors"
                >
                  {INSTITUTE_INFO.contact.email}
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-3 pt-2 border-t border-slate-800">
              <div className="p-2.5 bg-amber-600/20 text-amber-400 rounded-xl border border-amber-500/30 shrink-0 mt-1">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Office Opening Hours
                </span>
                <p className="text-xs text-slate-200 font-semibold leading-relaxed">
                  {INSTITUTE_INFO.contact.workingHours}
                </p>
              </div>
            </div>

            {/* Quick Button */}
            <button
              onClick={onOpenEnquiryModal}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold rounded-xl transition-all shadow-md cursor-pointer"
            >
              Fill Online Admission Enquiry Form
            </button>

          </div>

          {/* Right Column: Google Maps Interactive Embed */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-blue-800" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Google Maps Location (Kakadeo, Kanpur)
                  </h3>
                </div>
                <a
                  href={INSTITUTE_INFO.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-900 font-bold hover:underline flex items-center gap-1"
                >
                  <span>Open in Maps App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="w-full h-80 sm:h-96 rounded-xl overflow-hidden border border-slate-300 shadow-xs bg-slate-200 relative">
                <iframe
                  title="Apex Coaching Institute Kakadeo Kanpur Location"
                  src={INSTITUTE_INFO.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs text-slate-700 font-medium flex items-center justify-between">
                <span>📍 Nearby Landmarks: Opposite Gurudev Palace Cinema • Geeta Nagar Cross</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Easy Auto Connectivity</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
