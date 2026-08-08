import { Course, FacultyMember, StudentResult, Testimonial } from '../types';

export const INSTITUTE_INFO = {
  name: "Apex Coaching Institute",
  shortName: "Apex Kanpur",
  tagline: "Quality Conceptual Education for Class 9–12, JEE Main & NEET in Kakadeo, Kanpur",
  establishedYear: "2012",
  address: {
    street: "117/N/87, Kakadeo Coaching Hub",
    landmark: "Near Geeta Nagar Cross & Gurudev Palace Road",
    city: "Kanpur",
    state: "Uttar Pradesh",
    pincode: "208025",
    full: "117/N/87, Kakadeo Coaching Hub, Near Geeta Nagar Cross, Kanpur, UP 208025"
  },
  contact: {
    primaryPhone: "+91 98390 12345",
    secondaryPhone: "+91 512 2500123",
    whatsapp: "919839012345",
    displayWhatsapp: "+91 98390 12345",
    email: "admissions@apexkanpur.in",
    workingHours: "Mon – Sat: 7:00 AM – 8:00 PM | Sun: 8:00 AM – 1:30 PM",
  },
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.219213892711!2d80.297491!3d26.478951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c3836378c54e1%3A0x6b8d21b798cf0e78!2sKakadeo%2C%20Kanpur%2C%20Uttar%20Pradesh%20208025!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  googleMapsDirectUrl: "https://maps.google.com/?q=Kakadeo+Coaching+Hub+Kanpur",
  aboutSummary: "Established in 2012, Apex Coaching Institute is a dedicated academic center in Kakadeo, Kanpur. We focus on building rock-solid fundamentals in Physics, Chemistry, Mathematics, and Biology for students in Classes 9th to 12th, along with target batch preparation for JEE Main & NEET.",
  teachingApproach: [
    {
      title: "Concept-First Teaching",
      description: "We avoid rote learning. Every topic starts from core principles with step-by-step numerical solving."
    },
    {
      title: "Small Batch Size (Max 35 Students)",
      description: "Ensures every student receives personal attention, front-desk doubt resolution, and individual performance tracking."
    },
    {
      title: "Regular Sunday Test Series",
      description: "Weekly topic-wise tests aligned strictly with CBSE Board pattern and NTA JEE/NEET difficulty levels."
    },
    {
      title: "Printed Study Material & DPPS",
      description: "In-house structured Daily Practice Problem sheets (DPPs) with detailed solutions and formula handbooks."
    }
  ],
  studentSupport: [
    "Daily Doubt Clearance Desks after regular classes",
    "Parent-Teacher Meetings (PTMs) conducted monthly with detailed progress reports",
    "Air-conditioned spacious classrooms with digital projector facilities",
    "Dedicated revision & crash course batches before board exams",
    "Biometric student attendance system with auto SMS notification to parents"
  ]
};

export const COURSES: Course[] = [
  {
    id: "class-9-10-foundation",
    name: "Class 9th & 10th Foundation Batch",
    targetAudience: "Class 9 & 10 (CBSE / ICSE / UP Board)",
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology"],
    batchTiming: "4:00 PM – 6:15 PM (Mon to Sat)",
    duration: "1 Year Academic Session",
    description: "Designed to build strong analytical skills and numerical problem-solving early, preparing students for 10th Board Exams and future JEE/NEET competitive exams.",
    features: [
      "NCERT thorough coverage + Reference books practice (R.D. Sharma, Lakhmir Singh)",
      "Weekly Chapter-wise MCQ & Subjective Tests",
      "Special focus on Board Exam answer writing techniques"
    ],
    mode: "Offline Batch"
  },
  {
    id: "class-11-12-board-target",
    name: "Class 11th & 12th Board Target Batch",
    targetAudience: "Class 11 & 12 (CBSE / UP Board)",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology (PCMB)"],
    batchTiming: "Morning: 7:30 AM – 10:30 AM | Evening: 3:30 PM – 6:30 PM",
    duration: "1 Year Academic Session",
    description: "In-depth subject-wise coaching aligned strictly with latest CBSE/Board syllabus and numerical applications required for entrance readiness.",
    features: [
      "Complete syllabus coverage by November end for maximum revision time",
      "10+ Full-length Pre-Board mock examinations",
      "Practical viva guidance and lab-record assistance"
    ],
    mode: "Offline Batch"
  },
  {
    id: "jee-main-target",
    name: "JEE Main Entrance Target Batch",
    targetAudience: "Class 12th Appeared & 12th Passed (Droppers)",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    batchTiming: "8:00 AM – 1:00 PM (Mon to Sat)",
    duration: "1 Year Intensive Program",
    description: "Rigorous preparation covering Class 11th & 12th JEE Main syllabus with shortcut methods, speed techniques, and computer-based test (CBT) practice.",
    features: [
      "15 Years NTA Past Year Questions (PYQs) solved in class",
      "Formula memory maps & daily timed DPPs",
      "All India Rank (AIR) bench-marking mock tests"
    ],
    mode: "Offline Batch"
  },
  {
    id: "neet-medical-target",
    name: "NEET-UG Medical Entrance Batch",
    targetAudience: "Class 12th Appeared & 12th Passed (Droppers)",
    subjects: ["Physics", "Chemistry", "Botany", "Zoology"],
    batchTiming: "8:00 AM – 1:00 PM (Mon to Sat)",
    duration: "1 Year Dedicated Program",
    description: "Specialized coaching with line-by-line NCERT Biology emphasis and physical chemistry numerical speed development.",
    features: [
      "Line-by-line NCERT Biology decoding with diagram practice",
      "Physics formula application for 180/180 target",
      "30+ Full Syllabus NTA pattern mock tests"
    ],
    mode: "Offline Batch"
  }
];

export const FACULTY: FacultyMember[] = [
  {
    id: "f1",
    name: "Er. Rajesh Sharma",
    subject: "Physics",
    qualification: "B.Tech (IIT Kanpur)",
    experience: "14+ Years Teaching Experience",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    bio: "Passionate about making Physics intuitive. Specializes in mechanics, electrodynamics, and conceptual problem solving for JEE & Board exams.",
    specialization: "JEE Main & Class 12th Physics"
  },
  {
    id: "f2",
    name: "Dr. Anjali Srivastava",
    subject: "Chemistry",
    qualification: "Ph.D in Chemistry (CSJM University Kanpur), M.Sc Gold Medalist",
    experience: "11+ Years Teaching Experience",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    bio: "Renowned chemistry faculty in Kanpur known for simplifying Organic Reaction Mechanisms and Physical Chemistry numericals.",
    specialization: "Organic & Physical Chemistry"
  },
  {
    id: "f3",
    name: "Prof. Vivek Tripathi",
    subject: "Mathematics",
    qualification: "M.Sc Mathematics (Kanpur University)",
    experience: "12+ Years Teaching Experience",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    bio: "Focuses on building logical clarity in Calculus, Algebra, and Coordinate Geometry with speed tricks for entrance exams.",
    specialization: "Class 11-12 & JEE Mathematics"
  },
  {
    id: "f4",
    name: "Dr. Sunita Pandey",
    subject: "Biology (Botany & Zoology)",
    qualification: "M.Sc. Life Sciences, B.Ed (Kanpur University)",
    experience: "10+ Years Teaching Experience",
    photoUrl: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&q=80&w=400",
    bio: "Expert in NCERT Biology. Has mentored hundreds of successful MBBS aspirants in Kakadeo, Kanpur.",
    specialization: "NEET Biology & Class 12th Boards"
  }
];

export const STUDENT_RESULTS: StudentResult[] = [
  {
    id: "r1",
    studentName: "Aarav Gupta",
    course: "Class 12th Board Target (PCM)",
    marksOrRank: "97.6% (Physics: 98, Math: 99)",
    year: "2024",
    schoolOrBoard: "Seth Anandram Jaipuria School, Kanpur",
    subjectHighlights: "CBSE City Top Performer in Physics",
    verifiedStatus: true
  },
  {
    id: "r2",
    studentName: "Ananya Mishra",
    course: "NEET-UG Medical Target",
    marksOrRank: "685/720 (AIR 1,420)",
    year: "2024",
    schoolOrBoard: "DPS Kalyanpur, Kanpur",
    subjectHighlights: "Biology 355/360, Chemistry 165/180",
    verifiedStatus: true
  },
  {
    id: "r3",
    studentName: "Rohan Verma",
    course: "JEE Main Target Batch",
    marksOrRank: "99.42 Percentile (Rank 5,810)",
    year: "2024",
    schoolOrBoard: "BNSD Shiksha Niketan, Kanpur",
    subjectHighlights: "Mathematics 99.8 Percentile",
    verifiedStatus: true
  },
  {
    id: "r4",
    studentName: "Priya Yadav",
    course: "UP Board Class 12 Science",
    marksOrRank: "94.2% Marks (District Rank Holder)",
    year: "2024",
    schoolOrBoard: "Swaroop Nagar Inter College, Kanpur",
    subjectHighlights: "Physics 96/100, Chemistry 95/100",
    verifiedStatus: true
  },
  {
    id: "r5",
    studentName: "Devansh Tripathi",
    course: "Class 10th Foundation Batch",
    marksOrRank: "98.2% (Maths: 100/100, Science: 98/100)",
    year: "2024",
    schoolOrBoard: "St. Aloysius High School, Kanpur",
    subjectHighlights: "100/100 Perfect Score in Mathematics",
    verifiedStatus: true
  },
  {
    id: "r6",
    studentName: "Siddharth Chaurasia",
    course: "JEE Main Session 1 Target",
    marksOrRank: "99.18 Percentile",
    year: "2025",
    schoolOrBoard: "Sir Padampat Singhania Education Centre, Kanpur",
    subjectHighlights: "Physics 99.6 Percentile",
    verifiedStatus: true
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    authorName: "Sanjay Gupta",
    role: "Parent",
    courseYear: "Parent of Aarav Gupta (Class 12 CBSE Top Scorer)",
    rating: 5,
    comment: "The teachers at Apex Kakadeo are extremely dedicated. Er. Rajesh Sir's physics lectures helped my son gain immense confidence. Regular PTMs kept us updated on his mock test performance throughout the year.",
    date: "June 2024",
    isVerified: true
  },
  {
    id: "t2",
    authorName: "Ananya Mishra",
    role: "Student",
    courseYear: "NEET 2024 (Score: 685/720)",
    rating: 5,
    comment: "Dr. Sunita Ma'am's NCERT biology line-by-line analysis was a game changer for my NEET prep. Small batch size meant I could ask doubt anytime after class without waiting in long queues.",
    date: "May 2024",
    isVerified: true
  },
  {
    id: "t3",
    authorName: "Rohan Verma",
    role: "Alumnus",
    courseYear: "JEE Main 2024 (99.42 %ile)",
    rating: 5,
    comment: "Best coaching in Kakadeo Kanpur for genuine numerical practice! No unnecessary publicity or grand promises—just solid teaching, regular testing, and honest feedback.",
    date: "April 2024",
    isVerified: true
  }
];
