import React, { useState, useEffect } from 'react';
import { EnquiryFormData, StoredEnquiry } from '../types';
import { INSTITUTE_INFO, COURSES } from '../data/instituteData';
import { X, Send, Phone, MessageCircle, CheckCircle2, Sparkles, User, Users, BookOpen, MessageSquare } from 'lucide-react';

interface EnquiryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCourse?: string;
  onEnquirySubmitted: (enquiry: StoredEnquiry) => void;
}

export const EnquiryFormModal: React.FC<EnquiryFormModalProps> = ({
  isOpen,
  onClose,
  preselectedCourse,
  onEnquirySubmitted
}) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    studentName: '',
    parentName: '',
    classCourse: COURSES[0].name,
    phoneNumber: '',
    message: ''
  });

  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedCourse) {
      setFormData((prev) => ({ ...prev, classCourse: preselectedCourse }));
    }
  }, [preselectedCourse]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName.trim() || !formData.phoneNumber.trim()) return;

    const refId = `APX-${Math.floor(100000 + Math.random() * 900000)}`;
    const newEnquiry: StoredEnquiry = {
      ...formData,
      id: refId,
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }),
      status: 'New'
    };

    onEnquirySubmitted(newEnquiry);
    setSubmittedRef(refId);
  };

  const constructWhatsAppMessage = () => {
    const text = `Hello Apex Institute Kanpur,\nI am submitting an Admission Enquiry:\n\n• Student Name: ${formData.studentName || 'Not specified'}\n• Parent Name: ${formData.parentName || 'Not specified'}\n• Course Interested: ${formData.classCourse}\n• Contact Number: ${formData.phoneNumber}\n• Message/Query: ${formData.message || 'Please send batch details.'}`;
    return `https://wa.me/${INSTITUTE_INFO.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in duration-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
          aria-label="Close modal"
          id="close-enquiry-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedRef ? (
          /* Submission Success State */
          <div className="text-center space-y-5 py-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
                Ref ID: {submittedRef}
              </span>
              <h3 className="text-2xl font-black text-slate-900">
                Enquiry Submitted Successfully!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
                Thank you for contacting <strong>{INSTITUTE_INFO.name}</strong>. Our Kakadeo admission desk will call you at <strong>{formData.phoneNumber}</strong> shortly with batch details.
              </p>
            </div>

            {/* Quick WhatsApp Action */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <p className="text-xs text-slate-700 font-semibold">
                Want immediate response on WhatsApp?
              </p>
              <a
                href={constructWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm"
                id="success-whatsapp-send-btn"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Enquiry Copy to WhatsApp</span>
              </a>
            </div>

            <div className="pt-2 flex gap-2 justify-center">
              <button
                onClick={() => {
                  setSubmittedRef(null);
                  setFormData({
                    studentName: '',
                    parentName: '',
                    classCourse: COURSES[0].name,
                    phoneNumber: '',
                    message: ''
                  });
                }}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200"
              >
                Submit Another Enquiry
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg hover:bg-blue-800"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Form Content */
          <div className="space-y-6">
            
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 text-[11px] font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3 text-blue-700" /> Kakadeo Kanpur Admissions
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Admission Enquiry Form
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Fill this simple form to enquire about batch timings, fee structures, and scholarship test dates.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Student Name */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-blue-800" /> Student Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs text-slate-900 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
                />
              </div>

              {/* Parent Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-blue-800" /> Parent / Guardian Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Suresh Sharma"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs text-slate-900 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-blue-800" /> Phone / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9839012345"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs text-slate-900 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* Class / Course Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-blue-800" /> Preferred Class / Course *
                </label>
                <select
                  value={formData.classCourse}
                  onChange={(e) => setFormData({ ...formData, classCourse: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs text-slate-900 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                >
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.name}>
                      {course.name} ({course.targetAudience})
                    </option>
                  ))}
                  <option value="General Query / Other">General Admission Query</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-blue-800" /> Message / Specific Query
                </label>
                <textarea
                  rows={2}
                  placeholder="Ask about batch timings, fee installment plans, or demo classes..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs text-slate-900 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Submit Enquiry Button */}
              <button
                type="submit"
                className="w-full py-3.5 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="submit-enquiry-form-btn"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>Submit Enquiry</span>
              </button>

            </form>

            {/* Alternative Quick Contact Options: WhatsApp and Call Now */}
            <div className="pt-4 border-t border-slate-200 space-y-2">
              <span className="block text-[11px] font-bold text-slate-500 text-center uppercase tracking-wider">
                Or Connect Directly Via
              </span>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={constructWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  id="enquiry-modal-whatsapp-btn"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={`tel:${INSTITUTE_INFO.contact.primaryPhone.replace(/\s+/g, '')}`}
                  className="py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  id="enquiry-modal-call-btn"
                >
                  <Phone className="w-4 h-4 text-blue-700" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
