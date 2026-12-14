/**
 * EXPERIENCE — newest first.
 * from / to:  'YYYY-MM' used to calculate tenure on the page (to: null = present).
 * start / end: how the dates are displayed.
 * details:    optional, shown behind a "Details" toggle; use [] to hide it.
 * projects:   project numbers from projects.js worked on in that role.
 */

export const experience = [
  {
    id: 'iem-trust',
    role: 'Software Development Engineer – L1',
    company: 'Institute of Engineering & Management Trust',
    shortCompany: 'IEM Trust',
    location: 'Kolkata, India',
    start: 'July 2026',
    end: 'Present',
    from: '2026-07',
    to: null,
    summary:
      'Developing a university-wide ERP platform serving 10,000–15,000 registered students, built the IQAC Progress Portal, and built the Benchmarker and AI Guruji apps in React Native (Expo).',
    details: [
      'ERP modules for Admissions, Registration, Examinations, Fees, HR and Accounts.',
      'Data-driven workflows, RESTful API integrations, role-based access control (RBAC) and database-backed features using React.js and Redux.',
      'Benchmarker: Admin and Candidate portals with AI-powered aptitude assessments, question management, automated evaluation and performance analytics.',
      'IQAC Progress Portal: built end to end in React.js and Node.js, with Superadmin, Moderator, HOD and Faculty portals, campus- and department-scoped review, and score-based approval of department submissions.',
      'AI Guruji: a Class 8–12 CBSE/ICSE study app with chapter-wise material, exercises, quizzes and an AI tutor that teaches step by step, built end to end.',
    ],
    projects: ['02', '04', '05', '06'],
  },
  {
    id: 'iema-rnd',
    role: 'Software Developer',
    company: 'IEMA Research & Development Pvt. Ltd.',
    shortCompany: 'IEMA R&D',
    location: 'Kolkata, India',
    start: 'September 2024',
    end: 'June 2026',
    from: '2024-09',
    to: '2026-06',
    summary:
      'Built real-time IoT monitoring, led frontend development of AI Copy Correction, an AI answer-sheet evaluation tool, and designed a faculty self-appraisal system.',
    details: [
      'IoT Truck Management System: integrated real-time device telemetry through APIs and WebSocket communication for live monitoring, automated alerts, signal control workflows and data visualization.',
      'AI Copy Correction: question paper and answer-sheet ZIP uploads, student details read from OMR sheets, AI marking, and faculty review and marks entry through REST API integration.',
      'Faculty self-appraisal system with dual-role portals, pulling research publication data through APIs to calculate evaluation scores and streamline HR assessment.',
      'State management with Redux and Context API for reliable data exchange and responsive user experiences.',
    ],
    projects: ['01', '03'],
  },
  {
    id: 'iema-intern',
    role: 'Software Developer Intern',
    company: 'IEMA Research & Development Pvt. Ltd.',
    shortCompany: 'IEMA R&D (intern)',
    location: 'Kolkata, India',
    start: 'March 2024',
    end: 'August 2024',
    from: '2024-03',
    to: '2024-08',
    summary:
      'Created responsive university and departmental web applications using React.js, JavaScript, HTML5, CSS3 and Tailwind CSS.',
    details: [
      'Connected frontend applications to RESTful APIs and managed application state with Context API.',
    ],
    projects: [],
  },
];
