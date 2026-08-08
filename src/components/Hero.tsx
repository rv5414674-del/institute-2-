import React from 'react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { Phone, MessageCircle, ArrowRight, ShieldCheck, Award, Users, BookOpen, MapPin, CheckCircle2 } from 'lucide-react';
import { ActiveTab } from '../types';
import heroImage from '../assets/images/kanpur_coaching_hero_1786176741959.jpg';

interface HeroProps {
  onOpenEnquiryModal: (preselectedCourse?: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiryModal, setActiveTab }) => {
  const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Apex Institute Kanpur, I want to enquiry regarding admissions for Class 9-12 / JEE / NEET."
  )}`;

  return (
    <section className="relative theme-bg-dark text-white overflow-hidden py-12 md:py-16 transition-colors">
      {/* Background Gradient & Subtle Mesh */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headline, Description & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Location Tag Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-slate-100 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium backdrop-blur-xs">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Kakadeo Coaching Hub, Kanpur • Estd. 2012</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Shaping Academic Success in <span className="text-amber-400">Kanpur</span> with Strong Fundamentals
            </h1>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl">
              Apex Coaching Institute in Kakadeo offers disciplined classroom coaching for Class 9th–12th (CBSE & UP Board), JEE Main & NEET. Learn directly from experienced IITian & Ph.D faculty in small, focused batches.
            </p>

            {/* Action Buttons: Enquire Now | WhatsApp | Call Now */}
            <div className="pt-2 flex flex-wrap items-center gap-3" id="hero-cta-button-group">
              <button
                onClick={() => onOpenEnquiryModal()}
                className="w-full sm:w-auto px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="hero-enquire-now-btn"
              >
                <span>Enquire Now for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-xl shadow-md hover:shadow transition-all flex items-center justify-center gap-2"
                id="hero-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
                className="flex-1 sm:flex-none px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white text-sm font-bold rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2"
                id="hero-call-now-btn"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Max 35 Students Batch</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>IITian & Ph.D Faculty</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400 shrink-0" />
                <span>12+ Yrs Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Weekly Test Series</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Image + Quick Highlight Box */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-800">
              <img
                src={heroImage}
                alt="Apex Coaching Institute Classroom in Kakadeo Kanpur"
                className="w-full h-64 sm:h-72 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex flex-col justify-end p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" /> Authentic Kakadeo Kanpur Classroom
                </div>
                <p className="text-sm font-bold text-white">
                  State-of-the-Art Air Conditioned Classrooms & Doubt Desks
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  Located opposite Gurudev Palace Road, Kakadeo
                </p>
              </div>
            </div>

            {/* Quick Action Summary Box */}
            <div className="bg-slate-800/90 backdrop-blur-xs p-4 rounded-xl border border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Batches Starting Soon</p>
                <p className="text-sm font-bold text-slate-100 mt-0.5">Class 9, 10, 11, 12, JEE & NEET 2026-27</p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('courses');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold rounded-lg transition-colors cursor-pointer"
                id="hero-view-courses-btn"
              >
                View Batches
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
