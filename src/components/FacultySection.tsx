import React from 'react';
import { FACULTY } from '../data/instituteData';
import { GraduationCap, Award, BookOpen, Clock, CheckCircle, ShieldCheck } from 'lucide-react';

export const FacultySection: React.FC = () => {
  return (
    <section className="py-12 md:py-16 bg-slate-50" id="faculty-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-blue-700" /> Subject Matter Experts
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Experienced Faculty Team
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Learn from seasoned educators with degrees from top institutes like IIT Kanpur and CSJM University. Every faculty member brings over 10+ years of direct classroom teaching experience in Kanpur.
          </p>
        </div>

        {/* Faculty Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACULTY.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Teacher Photo */}
                <div className="relative h-56 bg-slate-200 overflow-hidden">
                  <img
                    src={teacher.photoUrl}
                    alt={`${teacher.name} - ${teacher.subject} Faculty Kakadeo Kanpur`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-blue-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs border border-blue-700 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-amber-400" /> Verified
                  </div>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-3 pt-8">
                    <span className="text-amber-300 text-xs font-extrabold uppercase tracking-wider block">
                      {teacher.subject} Specialist
                    </span>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {teacher.name}
                    </h3>
                  </div>
                </div>

                {/* Teacher Details */}
                <div className="p-5 space-y-3">
                  
                  {/* Qualification */}
                  <div className="flex items-start gap-2 text-xs font-semibold text-slate-800">
                    <GraduationCap className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" />
                    <span>{teacher.qualification}</span>
                  </div>

                  {/* Experience */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{teacher.experience}</span>
                  </div>

                  {/* Specialization */}
                  <div className="text-xs text-slate-600 font-medium pt-1">
                    <span className="font-bold text-slate-800">Focus:</span> {teacher.specialization}
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                    {teacher.bio}
                  </p>

                </div>
              </div>

              {/* Bottom Tag */}
              <div className="bg-slate-50 px-5 py-2.5 border-t border-slate-200 text-[11px] font-bold text-slate-700 flex items-center justify-between">
                <span>Kakadeo Center Faculty</span>
                <span className="text-blue-900">100% Offline</span>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Authenticity */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center max-w-2xl mx-auto">
          <p className="text-xs text-blue-900 font-semibold">
            📌 <strong>Zero Guest Faculty Policy:</strong> All listed teachers conduct regular daily lectures and personal doubt sessions at our Kakadeo campus.
          </p>
        </div>

      </div>
    </section>
  );
};
