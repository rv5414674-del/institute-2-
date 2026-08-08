import React, { useState } from 'react';
import { COURSES } from '../data/instituteData';
import { Clock, Calendar, BookOpen, Check, ArrowRight, Filter, Search, Sparkles } from 'lucide-react';

interface CoursesSectionProps {
  onOpenEnquiryModal: (courseName?: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onOpenEnquiryModal }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCourses = COURSES.filter((course) => {
    const matchesFilter =
      selectedFilter === 'all' ||
      (selectedFilter === 'foundation' && course.id.includes('foundation')) ||
      (selectedFilter === 'board' && course.id.includes('board')) ||
      (selectedFilter === 'jee' && course.id.includes('jee')) ||
      (selectedFilter === 'neet' && course.id.includes('neet'));

    const matchesSearch =
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subjects.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      course.targetAudience.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <section className="py-12 md:py-16 bg-slate-50 min-h-[600px]" id="courses-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full theme-bg-light theme-text-accent text-xs font-bold uppercase tracking-wider mb-3 border theme-border-light">
            <BookOpen className="w-3.5 h-3.5" /> Academic Programs Offered
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Classroom Courses & Batches
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Direct classroom coaching in Kakadeo, Kanpur for Class 9th to 12th, JEE Main & NEET with thorough syllabus coverage, daily doubt solving, and regular testing.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Filter Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedFilter === 'all'
                  ? 'theme-bg-dark text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Courses ({COURSES.length})
            </button>
            <button
              onClick={() => setSelectedFilter('foundation')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedFilter === 'foundation'
                  ? 'theme-bg-dark text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Class 9 & 10 Foundation
            </button>
            <button
              onClick={() => setSelectedFilter('board')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedFilter === 'board'
                  ? 'theme-bg-dark text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Class 11 & 12 Boards
            </button>
            <button
              onClick={() => setSelectedFilter('jee')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedFilter === 'jee'
                  ? 'theme-bg-dark text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              JEE Main Target
            </button>
            <button
              onClick={() => setSelectedFilter('neet')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedFilter === 'neet'
                  ? 'theme-bg-dark text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              NEET Medical
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search subject or class..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:bg-white"
            />
          </div>

        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6 space-y-4">
                
                {/* Header Badge & Name */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block theme-bg-light theme-text-accent text-[11px] font-bold px-2.5 py-0.5 rounded-md border theme-border-light mb-2">
                      {course.targetAudience}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                      {course.name}
                    </h3>
                  </div>
                  <span className="bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-md border border-emerald-200 shrink-0">
                    {course.mode}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {course.description}
                </p>

                {/* Subjects Grid */}
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Subjects Covered:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {course.subjects.map((subj, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-md"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Batch Timings & Duration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs border-t border-slate-100 font-medium text-slate-700">
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg">
                    <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase font-bold">Batch Timing</span>
                      <span className="font-semibold text-slate-900">{course.batchTiming}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg">
                    <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="block text-[10px] text-slate-500 uppercase font-bold">Duration</span>
                      <span className="font-semibold text-slate-900">{course.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Key Course Features */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Key Batch Features:</span>
                  <ul className="space-y-1">
                    {course.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action Footer */}
              <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-600 font-medium">
                  Batch Strength: <strong className="text-slate-900">Max 35 Students</strong>
                </span>
                <button
                  onClick={() => onOpenEnquiryModal(course.name)}
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                  id={`enquire-course-${course.id}`}
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Empty state if search returned no course */}
        {filteredCourses.length === 0 && (
          <div className="bg-white p-8 rounded-xl text-center border border-slate-200">
            <p className="text-slate-600 text-sm font-semibold">No courses match your current search.</p>
            <button
              onClick={() => {
                setSelectedFilter('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 bg-blue-900 text-white text-xs font-bold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
