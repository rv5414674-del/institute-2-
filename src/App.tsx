import React, { useState, useEffect } from 'react';
import { ActiveTab, StoredEnquiry, ThemeColor } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CoursesSection } from './components/CoursesSection';
import { AboutSection } from './components/AboutSection';
import { FacultySection } from './components/FacultySection';
import { ResultsSection } from './components/ResultsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { EnquiryFormModal } from './components/EnquiryFormModal';
import { StickyMobileBar } from './components/StickyMobileBar';
import { AdminEnquiryDrawer } from './components/AdminEnquiryDrawer';
import { Footer } from './components/Footer';
import { SeoHead } from './components/SeoHead';
import { INSTITUTE_INFO } from './data/instituteData';
import { ArrowRight, Phone, MessageCircle, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState<boolean>(false);
  const [preselectedCourse, setPreselectedCourse] = useState<string | undefined>(undefined);
  const [isAdminDrawerOpen, setIsAdminDrawerOpen] = useState<boolean>(false);

  // Theme color state (defaults to new Emerald Green theme)
  const [theme, setTheme] = useState<ThemeColor>(() => {
    try {
      const savedTheme = localStorage.getItem('apex_kanpur_theme') as ThemeColor;
      if (savedTheme && ['emerald', 'indigo', 'crimson', 'navy'].includes(savedTheme)) {
        return savedTheme;
      }
    } catch (e) {
      console.error('Failed to read theme from localStorage', e);
    }
    return 'emerald';
  });

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('apex_kanpur_theme', theme);
    } catch (e) {
      console.error('Failed to save theme to localStorage', e);
    }
  }, [theme]);

  // Load enquiries from localStorage
  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>(() => {
    try {
      const saved = localStorage.getItem('apex_kanpur_enquiries');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse saved enquiries', e);
    }
    return [
      {
        id: 'APX-782910',
        studentName: 'Shivam Agnihotri',
        parentName: 'Rakesh Agnihotri',
        classCourse: 'Class 11th & 12th Board Target Batch',
        phoneNumber: '9839123456',
        message: 'Inquiring about 11th CBSE Physics batch timing and fee installment structure.',
        createdAt: '08 Aug 2026, 10:15 AM',
        status: 'New'
      }
    ];
  });

  // Save enquiries to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('apex_kanpur_enquiries', JSON.stringify(enquiries));
    } catch (e) {
      console.error('Failed to save enquiries', e);
    }
  }, [enquiries]);

  const handleOpenEnquiryModal = (courseName?: string) => {
    setPreselectedCourse(courseName);
    setIsEnquiryModalOpen(true);
  };

  const handleEnquirySubmitted = (newEnquiry: StoredEnquiry) => {
    setEnquiries((prev) => [newEnquiry, ...prev]);
  };

  const handleUpdateEnquiryStatus = (id: string, newStatus: 'New' | 'Contacted' | 'Enrolled') => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
    );
  };

  const handleClearEnquiries = () => {
    if (window.confirm('Are you sure you want to clear all stored enquiries?')) {
      setEnquiries([]);
    }
  };

  const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Apex Institute Kanpur, I want to enquire regarding admissions for Class 9-12 / JEE / NEET."
  )}`;

  return (
    <div data-theme={theme} className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col justify-between selection:bg-emerald-800 selection:text-amber-300">
      
      {/* Dynamic SEO Meta & Schema.org JSON-LD */}
      <SeoHead activeTab={activeTab} selectedCourseName={preselectedCourse} />

      {/* Main Top Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        setTheme={setTheme}
        onOpenEnquiryModal={handleOpenEnquiryModal}
        onOpenAdminDrawer={() => setIsAdminDrawerOpen(true)}
        enquiryCount={enquiries.filter((e) => e.status === 'New').length}
      />

      {/* Dynamic Page Views */}
      <main className="flex-1">
        
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <div>
            <Hero
              onOpenEnquiryModal={handleOpenEnquiryModal}
              setActiveTab={setActiveTab}
            />

            {/* Quick Section: Academic Courses */}
            <CoursesSection onOpenEnquiryModal={handleOpenEnquiryModal} />

            {/* About Snapshot */}
            <AboutSection />

            {/* Faculty Section */}
            <FacultySection />

            {/* Verified Student Results */}
            <ResultsSection />

            {/* Direct Admission Enquiry Banner */}
            <section className="py-12 theme-bg-dark text-white relative overflow-hidden">
              <div className="max-w-5xl mx-auto px-4 text-center space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Admissions Open for 2026-2027
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Ready to Build Rock-Solid Academic Foundations in Kanpur?
                </h2>
                <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
                  Join our Kakadeo classroom batches for Class 9th–12th, JEE Main & NEET. Small batch size guaranteed (max 35 students per batch).
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => handleOpenEnquiryModal()}
                    className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2"
                    id="home-banner-enquire-btn"
                  >
                    <span>Submit Admission Enquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-2"
                    id="home-banner-whatsapp-btn"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Desk</span>
                  </a>

                  <a
                    href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
                    className="px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm rounded-xl border border-slate-700 transition-all flex items-center gap-2"
                    id="home-banner-call-btn"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>Call Center</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <TestimonialsSection />

            {/* Location & Contact */}
            <ContactSection onOpenEnquiryModal={handleOpenEnquiryModal} />
          </div>
        )}

        {/* COURSES VIEW */}
        {activeTab === 'courses' && (
          <CoursesSection onOpenEnquiryModal={handleOpenEnquiryModal} />
        )}

        {/* ABOUT VIEW */}
        {activeTab === 'about' && <AboutSection />}

        {/* FACULTY VIEW */}
        {activeTab === 'faculty' && <FacultySection />}

        {/* RESULTS VIEW */}
        {activeTab === 'results' && <ResultsSection />}

        {/* TESTIMONIALS VIEW */}
        {activeTab === 'testimonials' && <TestimonialsSection />}

        {/* CONTACT VIEW */}
        {activeTab === 'contact' && (
          <ContactSection onOpenEnquiryModal={handleOpenEnquiryModal} />
        )}

      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenEnquiryModal={handleOpenEnquiryModal}
      />

      {/* Admission Enquiry Modal Form */}
      <EnquiryFormModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        preselectedCourse={preselectedCourse}
        onEnquirySubmitted={handleEnquirySubmitted}
      />

      {/* Admin Lead Management Portal Drawer */}
      <AdminEnquiryDrawer
        isOpen={isAdminDrawerOpen}
        onClose={() => setIsAdminDrawerOpen(false)}
        enquiries={enquiries}
        onUpdateStatus={handleUpdateEnquiryStatus}
        onClearEnquiries={handleClearEnquiries}
      />

      {/* Sticky Mobile Bottom Action Bar */}
      <StickyMobileBar onOpenEnquiryModal={() => handleOpenEnquiryModal()} />

    </div>
  );
}

