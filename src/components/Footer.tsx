import React, { useState } from 'react';
import { INSTITUTE_INFO, COURSES } from '../data/instituteData';
import { ActiveTab } from '../types';
import { GraduationCap, MapPin, Phone, Mail, MessageCircle, ArrowUpRight, Globe, Shield, Sparkles } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenEnquiryModal: (courseName?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenEnquiryModal }) => {
  const [showSitemapModal, setShowSitemapModal] = useState(false);

  const handleNav = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Apex Institute Kanpur, I want to enquire regarding admissions for Class 9-12 / JEE / NEET."
  )}`;

  return (
    <footer className="bg-slate-950 text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Col 1: Brand & Local Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 theme-bg-dark rounded-xl flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight leading-none block">
                  {INSTITUTE_INFO.name}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Kakadeo Coaching Hub, Kanpur
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Apex Coaching Institute Kanpur provides concept-focused classroom coaching for Class 9th to 12th (CBSE / UP Board), JEE Main & NEET. Small batch sizes, experienced IITian/Ph.D faculty, and proven results.
            </p>

            <div className="space-y-2 text-xs font-medium text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{INSTITUTE_INFO.address.full}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {INSTITUTE_INFO.contact.primaryPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{INSTITUTE_INFO.contact.email}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-white transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('courses')} className="hover:text-white transition-colors">
                  Courses & Batches
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-white transition-colors">
                  About Institute
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('faculty')} className="hover:text-white transition-colors">
                  Faculty Profiles
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('results')} className="hover:text-white transition-colors">
                  Student Results
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('testimonials')} className="hover:text-white transition-colors">
                  Parent Reviews
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors">
                  Contact & Map
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic Batches */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              Kanpur Batches Offered
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-400">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    onClick={() => onOpenEnquiryModal(course.name)}
                    className="hover:text-amber-300 transition-colors text-left flex items-center gap-1"
                  >
                    <span>• {course.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Local SEO Keywords & Badges */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              Local SEO & Location
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Serving students across Kanpur including Kakadeo, Kalyanpur, Swaroop Nagar, Kidwai Nagar, Arya Nagar, Swaroop Nagar, Civil Lines, and Barra.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px]">
                Coaching institute in Kanpur
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px]">
                JEE Coaching Kakadeo
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px]">
                NEET Coaching Kanpur
              </span>
              <span className="bg-slate-900 border border-slate-800 text-slate-400 px-2 py-0.5 rounded text-[10px]">
                Class 10 CBSE Coaching Kanpur
              </span>
            </div>

            <button
              onClick={() => setShowSitemapModal(true)}
              className="text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center gap-1 pt-2"
              id="view-sitemap-btn"
            >
              <Globe className="w-3.5 h-3.5" /> View Website Sitemap & Local Info
            </button>
          </div>

        </div>

        {/* Bottom Copyright & Guarantee */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {INSTITUTE_INFO.name}, Kakadeo, Kanpur. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <Shield className="w-3.5 h-3.5 text-emerald-500" /> 100% Genuine Results & Faculty Info
            </span>
          </div>
        </div>

      </div>

      {/* Sitemap Modal */}
      {showSitemapModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-2xl max-w-lg w-full p-6 space-y-4 relative border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Website Sitemap & Local Business Info</h3>
              <button
                onClick={() => setShowSitemapModal(false)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="text-xs space-y-3 max-h-96 overflow-y-auto">
              <div>
                <p className="font-bold text-slate-900 uppercase tracking-wider mb-1">Indexed Pages:</p>
                <ul className="grid grid-cols-2 gap-1.5 text-slate-700">
                  <li className="bg-slate-50 p-2 rounded">/ (Home Page)</li>
                  <li className="bg-slate-50 p-2 rounded">/courses (All Batches)</li>
                  <li className="bg-slate-50 p-2 rounded">/about (Institute & Facilities)</li>
                  <li className="bg-slate-50 p-2 rounded">/faculty (Teacher Credentials)</li>
                  <li className="bg-slate-50 p-2 rounded">/results (Verified Board & Ranks)</li>
                  <li className="bg-slate-50 p-2 rounded">/testimonials (Parent Reviews)</li>
                  <li className="bg-slate-50 p-2 rounded">/contact (Address & Map)</li>
                  <li className="bg-slate-50 p-2 rounded">/enquiry (Admission Form)</li>
                </ul>
              </div>

              <div>
                <p className="font-bold text-slate-900 uppercase tracking-wider mb-1">Local Business Details:</p>
                <p className="text-slate-600 leading-relaxed">
                  <strong>Name:</strong> {INSTITUTE_INFO.name}<br />
                  <strong>Address:</strong> {INSTITUTE_INFO.address.full}<br />
                  <strong>Primary Phone:</strong> {INSTITUTE_INFO.contact.primaryPhone}<br />
                  <strong>City/State:</strong> Kanpur, Uttar Pradesh, India (208025)
                </p>
              </div>
            </div>

            <div className="text-right">
              <button
                onClick={() => setShowSitemapModal(false)}
                className="px-4 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
};
