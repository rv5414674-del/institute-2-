import React, { useState } from 'react';
import { STUDENT_RESULTS } from '../data/instituteData';
import { Trophy, Award, CheckCircle2, ShieldCheck, Filter, School, Medal } from 'lucide-react';

export const ResultsSection: React.FC = () => {
  const [yearFilter, setYearFilter] = useState<string>('all');

  const filteredResults = STUDENT_RESULTS.filter(
    (res) => yearFilter === 'all' || res.year === yearFilter
  );

  return (
    <section className="py-12 md:py-16 bg-white" id="results-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5 text-amber-700" /> Verifiable Achievements
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Recent Student Results & Top Performances
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            We take pride in transparent academic outcomes. Here are recent board exam toppers and competitive rank holders from Kanpur schools who trained at our Kakadeo institute.
          </p>
        </div>

        {/* Filter Tabs by Year */}
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setYearFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              yearFilter === 'all'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Verified Results
          </button>
          <button
            onClick={() => setYearFilter('2025')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              yearFilter === '2025'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2025 Results
          </button>
          <button
            onClick={() => setYearFilter('2024')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              yearFilter === '2024'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2024 Results
          </button>
        </div>

        {/* Results Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResults.map((result) => (
            <div
              key={result.id}
              className="bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative overflow-hidden group"
            >
              {/* Top Accent Bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-500 via-blue-600 to-indigo-600" />

              <div className="space-y-3">
                
                {/* Year & Verified Badge */}
                <div className="flex items-center justify-between text-xs">
                  <span className="bg-slate-200 text-slate-800 font-bold px-2.5 py-0.5 rounded-md">
                    Session {result.year}
                  </span>
                  {result.verifiedStatus && (
                    <span className="flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-md font-bold text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Score
                    </span>
                  )}
                </div>

                {/* Score / Rank Highlight Box */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 text-center shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                    Achievement / Rank
                  </span>
                  <div className="text-xl sm:text-2xl font-black text-blue-900 mt-0.5">
                    {result.marksOrRank}
                  </div>
                </div>

                {/* Student Name & Course */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                    {result.studentName}
                  </h3>
                  <p className="text-xs font-semibold text-blue-800 mt-0.5">
                    {result.course}
                  </p>
                </div>

                {/* School Name */}
                <div className="flex items-start gap-2 text-xs text-slate-700 border-t border-slate-200/80 pt-2 font-medium">
                  <School className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>{result.schoolOrBoard}</span>
                </div>

                {/* Highlights */}
                {result.subjectHighlights && (
                  <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-lg text-xs font-semibold text-amber-950 flex items-center gap-1.5">
                    <Medal className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{result.subjectHighlights}</span>
                  </div>
                )}

              </div>

              {/* Bottom Note */}
              <div className="text-[11px] text-slate-500 font-medium pt-2 border-t border-slate-200/60 flex items-center justify-between">
                <span>Kakadeo Classroom Batch</span>
                <span className="text-slate-800 font-semibold">Kanpur Center</span>
              </div>
            </div>
          ))}
        </div>

        {/* Policy Box */}
        <div className="bg-slate-900 text-slate-200 rounded-xl p-5 text-xs text-center max-w-3xl mx-auto space-y-1">
          <p className="font-bold text-white">
            🛡️ Zero Fake Results Promise
          </p>
          <p className="text-slate-300">
            All listed marks, board percentages, and entrance ranks belong strictly to enrolled classroom students of Apex Coaching Institute Kanpur. Roll numbers & scorecards are available for parent verification at our Kakadeo office.
          </p>
        </div>

      </div>
    </section>
  );
};
