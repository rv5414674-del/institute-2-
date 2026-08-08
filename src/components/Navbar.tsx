import React, { useState } from 'react';
import { ActiveTab, ThemeColor } from '../types';
import { INSTITUTE_INFO } from '../data/instituteData';
import { Phone, MessageCircle, Menu, X, GraduationCap, MapPin, Sparkles, Inbox, Palette } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  theme: ThemeColor;
  setTheme: (theme: ThemeColor) => void;
  onOpenEnquiryModal: (preselectedCourse?: string) => void;
  onOpenAdminDrawer: () => void;
  enquiryCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  theme,
  setTheme,
  onOpenEnquiryModal,
  onOpenAdminDrawer,
  enquiryCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'about', label: 'About' },
    { id: 'faculty', label: 'Faculty' },
    { id: 'results', label: 'Results' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ];

  const themeOptions: { id: ThemeColor; name: string; colorDot: string; bgClass: string }[] = [
    { id: 'emerald', name: 'Royal Emerald (रॉयल ग्रीन)', colorDot: 'bg-emerald-600', bgClass: 'bg-emerald-900' },
    { id: 'indigo', name: 'Deep Indigo (इंडीगो)', colorDot: 'bg-indigo-600', bgClass: 'bg-indigo-900' },
    { id: 'crimson', name: 'Academic Crimson (लाल)', colorDot: 'bg-rose-600', bgClass: 'bg-rose-900' },
    { id: 'navy', name: 'Classic Navy (नीला)', colorDot: 'bg-blue-600', bgClass: 'bg-blue-900' },
  ];

  const handleNavClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${INSTITUTE_INFO.contact.whatsapp}?text=${encodeURIComponent(
    "Hello Apex Institute Kanpur, I want to enquiry regarding admissions for Class 9-12 / JEE / NEET."
  )}`;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Banner Notice - Local & Contact Info */}
      <div className="theme-bg-dark text-slate-100 text-xs py-1.5 px-4 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full text-[11px] font-medium border border-amber-400/30">
              <Sparkles className="w-3 h-3 text-amber-400" /> Admissions Open 2026–27
            </span>
            <span className="hidden md:inline text-slate-300">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300">
              <MapPin className="w-3 h-3 text-red-400" /> {INSTITUTE_INFO.address.street}, {INSTITUTE_INFO.address.city}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-xs font-medium">
            <a
              href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
              id="top-nav-call-link"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{INSTITUTE_INFO.contact.primaryPhone}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors"
              id="top-nav-whatsapp-link"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* Theme Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowThemePicker(!showThemePicker)}
                className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-slate-100 px-2.5 py-0.5 rounded-md border border-white/20 text-[11px] transition-colors cursor-pointer"
                title="Change Color Scheme / रंग बदलें"
                id="theme-selector-btn"
              >
                <Palette className="w-3 h-3 text-amber-300" />
                <span>Color</span>
              </button>

              {showThemePicker && (
                <div className="absolute right-0 mt-1 w-52 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-2 z-50 space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Select Theme Color:</p>
                  {themeOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setTheme(opt.id);
                        setShowThemePicker(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                        theme === opt.id ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${opt.colorDot} border border-white/40`} />
                        {opt.name}
                      </span>
                      {theme === opt.id && <span className="text-[10px]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Admin Enquiries Button */}
            <button
              onClick={onOpenAdminDrawer}
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-slate-100 px-2.5 py-0.5 rounded-md border border-white/20 text-[11px] transition-colors"
              title="View Received Admission Enquiries"
              id="admin-enquiries-btn"
            >
              <Inbox className="w-3 h-3 text-amber-300" />
              <span>Enquiries</span>
              {enquiryCount > 0 && (
                <span className="bg-amber-400 text-slate-950 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold">
                  {enquiryCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Institute Name */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
            id="brand-logo-container"
          >
            <div className="w-11 h-11 theme-bg-dark rounded-xl flex items-center justify-center text-white shadow-md transition-colors">
              <GraduationCap className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold text-slate-900 tracking-tight leading-none group-hover:theme-text-accent transition-colors">
                  {INSTITUTE_INFO.name}
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium tracking-wide mt-1">
                Kakadeo Coaching Hub, Kanpur
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'theme-bg-light theme-text-accent border theme-border-light font-bold'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 transition-colors"
              id="desktop-call-now-btn"
            >
              <Phone className="w-3.5 h-3.5 theme-text-accent" /> Call Now
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
              id="desktop-whatsapp-btn"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" /> WhatsApp
            </a>

            <button
              onClick={() => onOpenEnquiryModal()}
              className="inline-flex items-center gap-2 px-4 py-2 theme-btn-primary text-white text-xs font-bold rounded-lg shadow-xs hover:shadow transition-all cursor-pointer"
              id="desktop-enquire-now-btn"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenEnquiryModal()}
              className="px-3 py-1.5 theme-btn-primary text-white text-xs font-bold rounded-md shadow-xs"
              id="mobile-enquire-top-btn"
            >
              Enquire
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg focus:outline-none"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`mobile-nav-${item.id}`}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'theme-bg-dark text-white'
                      : 'text-slate-700 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-2">
            {/* Mobile Theme Switcher Pills */}
            <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
              <p className="text-[11px] font-bold text-slate-600 mb-1.5">Choose Color Theme / रंग चुनें:</p>
              <div className="grid grid-cols-2 gap-1.5">
                {themeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setTheme(opt.id)}
                    className={`px-2 py-1.5 rounded-md text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                      theme === opt.id
                        ? 'bg-amber-400 text-slate-950 border-amber-500'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${opt.colorDot}`} />
                    <span className="truncate">{opt.name.split(' ')[1]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 py-2.5 bg-slate-100 text-slate-800 rounded-lg text-xs font-bold border border-slate-200"
                id="mobile-drawer-call-btn"
              >
                <Phone className="w-4 h-4 theme-text-accent" /> Call Institute
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-bold border border-emerald-200"
                id="mobile-drawer-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

