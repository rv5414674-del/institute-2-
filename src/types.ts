export interface Course {
  id: string;
  name: string;
  targetAudience: string; // e.g. "Class 11 & 12 (CBSE / UP Board)"
  subjects: string[];
  batchTiming: string;
  duration: string;
  description: string;
  features: string[];
  mode: 'Offline Batch' | 'Hybrid' | 'Doubt & Test Series';
}

export interface FacultyMember {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experience: string;
  photoUrl: string;
  bio: string;
  specialization: string;
}

export interface StudentResult {
  id: string;
  studentName: string;
  course: string;
  marksOrRank: string;
  year: string;
  schoolOrBoard: string;
  subjectHighlights?: string;
  verifiedStatus: boolean;
}

export interface Testimonial {
  id: string;
  authorName: string;
  role: 'Student' | 'Parent' | 'Alumnus';
  courseYear: string;
  rating: number;
  comment: string;
  date: string;
  isVerified: boolean;
}

export interface EnquiryFormData {
  studentName: string;
  parentName: string;
  classCourse: string;
  phoneNumber: string;
  message: string;
  preferredBatchTime?: string;
}

export interface StoredEnquiry extends EnquiryFormData {
  id: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Enrolled';
}

export type ActiveTab = 'home' | 'courses' | 'about' | 'faculty' | 'results' | 'testimonials' | 'contact';

export type ThemeColor = 'emerald' | 'indigo' | 'crimson' | 'navy';

