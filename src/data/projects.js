/**
 * PROJECTS — the featured work gallery and case studies.
 *
 * image:   import a file from src/assets/projects and set it here to replace the
 *          built-in illustrated preview, e.g.
 *            import intellitestShot from '../assets/projects/intellitest.png';
 *            ...
 *            image: intellitestShot,
 *          Leave as null to keep the illustrated preview.
 * links:   leave any link as null and its button is not rendered.
 *          Only add URLs that really exist.
 * preview: built-in illustration ('intellitest' | 'iot' | 'erp' | 'benchmarker' | 'iqac' | 'guruji').
 * accent:  'brass' | 'sky' | 'clay' | 'moss' | 'violet' | 'rose' | 'teal' (this project's colour across the site)
 * trustedWith / stakes: shown as the project's focus, and why it mattered.
 */

export const projects = [
  {
    id: 'iot-truck',
    number: '01',
    title: 'IoT Truck Management System',
    category: 'Real-time monitoring',
    domain: 'Industrial IoT',
    accent: 'sky',
    trustedWith: 'Live collision alerts',
    stakes:
      'Operators act on what the dashboard shows. A stale or missed alert on a busy road section is a safety problem, not a UI bug.',
    preview: 'iot',
    image: null,
    imageAlt: 'IoT truck monitoring dashboard with road sections and live events',
    summary:
      'A real-time monitoring system for truck movement, road-section occupancy, sensor data, and collision alerts.',
    problem:
      'Operators need to see, at a glance and without refreshing, where trucks are, which road sections are occupied and when a collision risk appears.',
    solution:
      'Live dashboards fed by sensor streams that show occupancy, truck status and alerts as they happen, with separate views for superadmins and clients.',
    features: [
      'Superadmin and client portals.',
      'Live sensor status and occupancy monitoring.',
      'Real-time updates and collision alert visualization.',
      'Truck and road-section status tracking.',
      'Automated alerts and signal control workflows.',
    ],
    architecture: ['Field sensors', 'MQTT', 'Socket.io / WebSocket', 'React dashboards'],
    role: 'Software Development Engineer',
    contribution:
      'Integrated real-time device telemetry through APIs and WebSocket communication, enabling live monitoring, automated alerts, signal control workflows and operational data visualization.',
    stack: ['React.js', 'WebSocket', 'MQTT', 'Socket.io'],
    links: { live: null, repo: null },
  },
  {
    id: 'erp',
    number: '02',
    title: 'Institutional ERP Platform',
    category: 'Enterprise software',
    domain: 'ERP',
    accent: 'clay',
    trustedWith: 'Institutional records & access',
    stakes:
      'HR, accounts and examination data belong to real staff and students. Each role must see exactly what it should, and nothing more.',
    preview: 'erp',
    image: null,
    imageAlt: 'Institutional ERP dashboard with sidebar modules and a data table',
    summary:
      'A university-wide ERP platform serving 10,000–15,000 registered students, with role-based access across Admissions, Registration, Examinations, Fees, HR and Accounts.',
    problem:
      'Departments like HR, Accounts and Examinations each have their own workflows and permissions, but need to work from one system.',
    solution:
      'A modular ERP where access is driven by role, and each department gets consistent CRUD interfaces backed by REST APIs.',
    features: [
      'Role-based access control (RBAC).',
      'Authentication and authorization flows.',
      'CRUD interfaces and REST API integration.',
      'Admissions, Registration, Examinations, Fees, HR and Accounts modules.',
      'Data-driven workflows and database-backed features.',
    ],
    architecture: ['Auth & RBAC', 'Module routing', 'Department modules', 'REST APIs'],
    role: 'Software Development Engineer',
    contribution:
      'Implementing data-driven workflows, RESTful API integrations, role-based access control and database-backed features using React.js and Redux.',
    stack: ['React.js', 'Redux', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
    links: { live: null, repo: null },
  },
  {
    id: 'intellitest',
    number: '03',
    title: 'AI Copy Correction',
    category: 'AI answer-sheet evaluation',
    domain: 'EdTech',
    accent: 'brass',
    trustedWith: 'Student marks & faculty review',
    stakes:
      "A wrong mark is a wrong grade on a real student's record. The AI assists the teacher, never replaces them: anything it isn't sure about is flagged for faculty review, so no student is penalised because of the AI.",
    preview: 'intellitest',
    image: null,
    imageAlt: 'AI Copy Correction faculty portal showing detected student details, AI marks and faculty edits',
    summary:
      "An AI assistant that helps teachers check answer sheets. Upload a question paper and a ZIP of answer sheets, and it reads each student's details from the OMR section, checks the answers, suggests marks and flags anything that needs a teacher's judgement.",
    problem:
      "Faculty spend hours checking large stacks of answer sheets by hand, then entering every student's marks one by one.",
    solution:
      "Each faculty member has their own portal. They upload the question paper and a ZIP of unchecked answer sheets. The system reads each student's enrollment number, registration number and name from the OMR section, AI checks the paper and suggests marks, and any answer it cannot confidently assess is flagged as needing human review. Faculty review the flagged answers, edit any mark and enter the final marks.",
    features: [
      'Upload a question paper, then a ZIP of unchecked answer sheets for it.',
      "Reads each student's enrollment number, registration number and name from the OMR section.",
      'AI checks every answer against the question paper and suggests marks.',
      'Answers the AI cannot confidently assess are flagged "Needs review" for faculty, so students are never marked down because of the AI.',
      'Faculty can review the AI marks and edit any of them, for example to give more marks.',
      'Edited marks are labelled "Faculty edited", so AI marks and faculty changes stay distinct.',
      "A separate portal for each faculty member to check papers and enter students' marks.",
      'Built to help teachers: it saves hours on large batches of papers, while the final decision stays with faculty.',
    ],
    architecture: ['Faculty portal', 'Question paper + ZIP upload', 'OMR detail detection', 'AI evaluation', 'Needs-review flagging', 'Faculty review & marks entry'],
    role: 'Software Development Engineer',
    contribution:
      'Led frontend development of the faculty portal: question paper and answer-sheet ZIP uploads, the AI checking and marking flow, the "Needs review" queue for answers that need a human, and the review screen where faculty edit and enter marks, integrated through REST APIs.',
    stack: ['React.js', 'Redux', 'Context API', 'Node.js', 'REST APIs'],
    links: { live: null, repo: null },
  },
  {
    id: 'benchmarker',
    number: '04',
    title: 'Benchmarker',
    category: 'Cross-platform mobile app',
    domain: 'Assessments',
    accent: 'moss',
    trustedWith: "The app's architecture",
    stakes:
      'Every later feature is built on the structure laid down first. Getting it wrong would slow down everyone who builds on it.',
    preview: 'benchmarker',
    image: null,
    imageAlt: 'Benchmarker mobile screens: a test question and an analytics view',
    summary:
      'A React Native application for aptitude assessments, candidate evaluation, question management, and performance analytics.',
    problem:
      'Creating, running and evaluating aptitude tests should work on any phone, for both the people taking them and the people managing them.',
    solution:
      'One Expo codebase with admin and candidate experiences, AI-generated assessments, question management and built-in analytics.',
    features: [
      'Admin and candidate portals.',
      'AI-generated aptitude assessments.',
      'Question management.',
      'Automated evaluation and performance analytics.',
      'Cross-platform application using React Native and Expo.',
    ],
    architecture: ['Expo app shell', 'Role-based navigation', 'Assessment engine', 'Analytics'],
    role: 'Software Development Engineer',
    contribution:
      'Architected the application structure and developed the Admin and Candidate portals, AI-powered assessments, automated evaluation and analytics.',
    stack: ['React Native', 'Expo', 'JavaScript'],
    // Store links render as badges only when set.
    links: { live: null, repo: null, appStore: null, playStore: null },
  },
  {
    id: 'iqac',
    number: '05',
    title: 'IQAC Progress Portal',
    category: 'Quality assurance workflow',
    domain: 'Higher education',
    accent: 'teal',
    trustedWith: 'Department scores & approvals',
    stakes:
      'Department scores come only from approved work, so every submission passes through department, moderator and superadmin review before it counts.',
    preview: 'iqac',
    image: null,
    imageAlt: 'IQAC Progress Portal: submission pipeline, moderator reviews and department scores',
    summary:
      'A multi-campus IQAC portal where faculty submit their work, departments finalise it, moderators review it and the superadmin approves it, giving every department a score.',
    problem:
      'Tracking quality-assurance work across many departments and campuses needs clear ownership at every level, a review trail and a fair way to score each department.',
    solution:
      "Role-based portals in one review pipeline. Faculty submit their work, and the department HOD makes the final submission. Moderators, assigned by the superadmin to specific departments on specific campuses, review it and forward it with comments and feedback. The superadmin then accepts or rejects it. Accepted submissions add to the department's score; rejected ones do not.",
    features: [
      'Portals for Superadmin, Moderator, Department HOD and Faculty.',
      'Faculty submit their work; the HOD makes the final submission for the department.',
      'Submissions organised by department and campus.',
      'Superadmin assigns moderators to multiple departments; each moderator sees only the campus departments assigned to them.',
      'Moderators review submissions and forward them to the superadmin with comments and feedback.',
      "Superadmin accepts or rejects each submission based on the moderator's review.",
      'Score-based: every accepted submission adds to the department score, and rejected submissions do not count.',
    ],
    architecture: ['Role-based portals', 'Campus & department scoping', 'Submission pipeline', 'Moderator review', 'Approval & scoring'],
    role: 'Software Development Engineer',
    contribution:
      'Built the portal end to end: the role-based portals, campus- and department-scoped moderator access, the submission and review pipeline with comments and feedback, and the scoring that counts only accepted submissions.',
    stack: ['React.js', 'Node.js', 'REST APIs'],
    links: { live: null, repo: null },
  },
  {
    id: 'ai-guruji',
    number: '06',
    title: 'AI Guruji',
    category: 'AI-powered learning app',
    domain: 'EdTech',
    accent: 'violet',
    trustedWith: 'Guided learning for school students',
    stakes:
      'The goal is learning, not copying. The AI tutor guides students step by step and reveals a full solution only when they have tried and still need it.',
    preview: 'guruji',
    image: null,
    imageAlt: 'AI Guruji mobile screens: a chapter with study material, and the AI tutor giving step-by-step hints',
    summary:
      'A React Native study app for Class 8–12 students on the CBSE and ICSE boards, with chapter-wise study material, exercises, quizzes and an AI tutor that guides students step by step.',
    problem:
      'Students need one place for study material and practice across every subject, and help when they are stuck that teaches them instead of simply handing over the answer.',
    solution:
      'An app organised by board, class, subject and chapter, with chapter documents to read, exercise questions, quizzes and AI-generated practice questions. When a student is stuck, the AI tutor gives step-by-step hints rather than the answer, and reveals the complete solution only after repeated attempts.',
    features: [
      'Covers Class 8–12 for CBSE and ICSE boards, across all subjects.',
      'Chapter-wise study material with an in-app document reader.',
      'Chapter-wise search with AI-generated practice questions.',
      'Exercise questions and quizzes for every chapter.',
      'An AI tutor that guides students step by step with hints instead of giving direct answers.',
      'The full solution is revealed only if a student still needs it after repeated attempts.',
    ],
    architecture: ['Expo app shell', 'Board → class → subject → chapter', 'Document reader', 'Exercises & quizzes', 'AI tutor (step-by-step hints)'],
    role: 'Software Development Engineer',
    contribution:
      'Built the app end to end: navigation by board, class, subject and chapter, the document reader, exercises and quizzes, and the AI tutor flow that guides students through hints before revealing a solution.',
    stack: ['React Native', 'Expo', 'JavaScript'],
    // Store links render as badges only when set.
    links: { live: null, repo: null, appStore: null, playStore: null },
  },
];
