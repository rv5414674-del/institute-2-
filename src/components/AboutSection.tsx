import React from 'react';
import { INSTITUTE_INFO } from '../data/instituteData';
import { Award, CheckCircle2, Users, BookMarked, Shield, Clock, HeartHandshake, MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-12 md:py-16 bg-white" id="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-blue-700" /> Academic Excellence Since 2012
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            About {INSTITUTE_INFO.name}, Kanpur
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Located in Kakadeo—Kanpur's premier educational center—Apex Coaching Institute provides disciplined, concept-driven coaching to help students excel in board examinations and competitive entrance tests.
          </p>
        </div>

        {/* Vision & Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-900" />
              12+ Years of Classroom Trust
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Founded in 2012, our institute was established with a singular mission: to eliminate the culture of memory-based cramming and replace it with genuine conceptual clarity in Mathematics and Sciences.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              Unlike large commercial chains where students get lost in crowds of 100+ per hall, we strictly restrict batch size to <strong>35 students</strong>. This ensures that every child receives front-bench attention, personalized feedback, and continuous motivation.
            </p>
            
            <div className="pt-2 grid grid-cols-2 gap-3 border-t border-slate-200 text-xs font-semibold text-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>100% Offline Classroom Focus</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Kanpur CBSE & Board Specialization</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>IITian & Ph.D Faculty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Regular PTM & SMS Alerts</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-blue-900 text-white p-6 rounded-2xl shadow-md space-y-2">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Our Core Mission</span>
              <h4 className="text-lg font-bold">Concept First, Speed Follows</h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                We believe that speed in numerical solving comes naturally once the underlying concept is crystal clear. Our step-by-step methodology equips students with fundamental understanding, enabling them to tackle new or complex questions with ease.
              </p>
            </div>

            <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-md space-y-2">
              <span className="text-emerald-300 text-xs font-bold uppercase tracking-wider">Prime Location</span>
              <h4 className="text-lg font-bold">Heart of Kakadeo Coaching Area</h4>
              <p className="text-sm text-emerald-100 leading-relaxed">
                Situated on Geeta Nagar Cross / Gurudev Palace Road, Kakadeo, our center is easily accessible via auto, city bus, and e-rickshaw from all parts of Kanpur (Swaroop Nagar, Kalyanpur, Kidwai Nagar, Arya Nagar, Civil Lines).
              </p>
            </div>
          </div>

        </div>

        {/* Teaching Approach */}
        <div className="space-y-6 pt-4">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900">Our Structured Teaching Methodology</h3>
            <p className="text-xs text-slate-500 mt-1">A proven academic cycle followed throughout the academic year</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSTITUTE_INFO.teachingApproach.map((approach, index) => (
              <div
                key={index}
                className="bg-slate-50 p-5 rounded-xl border border-slate-200 hover:border-blue-300 transition-all space-y-2"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-900 text-white text-xs font-extrabold flex items-center justify-center">
                  0{index + 1}
                </div>
                <h4 className="text-base font-bold text-slate-900">{approach.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Student Support System */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600/30 rounded-xl border border-blue-500/30 text-amber-400">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Complete Student & Parent Support System</h3>
              <p className="text-xs text-slate-300">Beyond classroom teaching—we ensure individual monitoring every step of the way</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INSTITUTE_INFO.studentSupport.map((supportItem, index) => (
              <div key={index} className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/80 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-200 leading-relaxed font-medium">{supportItem}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
