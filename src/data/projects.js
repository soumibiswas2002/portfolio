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
 * preview: built-in illustration ('intellitest' | 'iot' | 'erp' | 'benchmarker').
 * accent:  'brass' | 'sky' | 'clay' | 'moss' (also the colour of this project's key in the hero)
 * trustedWith / stakes: what the team handed you, and why it mattered.
 */

export const projects = [
  {
    id: 'intellitest',
    number: '01',
    title: 'IntelliTest',
    category: 'AI-powered examination platform',
    domain: 'EdTech',
    accent: 'brass',
    trustedWith: 'Exam marks & student results',
    stakes:
      "A wrong mark is a wrong grade on a real student's record, so every AI suggestion passes through faculty review.",
    preview: 'intellitest',
    image: null,
    imageAlt: 'IntelliTest examination dashboard',
    summary:
      'An examination and evaluation platform with multi-role portals, automated exam scheduling, AI-assisted answer evaluation, and student performance analytics.',
    problem:
      'Running exams end to end (scheduling, collecting answer sheets, evaluating, reporting) involves several roles and a lot of repetitive manual work.',
    solution:
      'One platform with a portal per role, scheduled exam lifecycles, AI-assisted evaluation that faculty can review and override, and analytics on top.',
    features: [
      'Student, faculty, admin and superadmin portals.',
      'Automated examination scheduling and status handling using Node-cron.',
      'AI-assisted evaluation with faculty review and mark overrides.',
      'Bulk answer-sheet PDF/ZIP processing.',
      'Performance analytics and examination dashboards.',
    ],
    // TODO: adjust these layers to match the real architecture.
    architecture: ['Role-based portals', 'REST API', 'Node-cron scheduler', 'AI evaluation', 'Analytics'],
    role: 'Software Development Engineer',
    // TODO: specify exactly which frontend / backend modules you handled.
    contribution: 'Contributed to the development of key application modules and their interfaces.',
    stack: ['React.js', 'Node.js', 'Node-cron', 'REST APIs'], // TODO: confirm stack
    links: { live: null, repo: null },
  },
  {
    id: 'iot-truck',
    number: '02',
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
    ],
    architecture: ['Field sensors', 'MQTT', 'Socket.io / WebSocket', 'React dashboards'],
    role: 'Software Development Engineer',
    contribution: 'Developed dashboard interfaces for real-time IoT monitoring and data visualization.',
    stack: ['React.js', 'WebSocket', 'MQTT', 'Socket.io'],
    links: { live: null, repo: null },
  },
  {
    id: 'erp',
    number: '03',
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
      'An institutional ERP platform supporting role-based access and administrative workflows across multiple departments.',
    problem:
      'Departments like HR, Accounts and Examinations each have their own workflows and permissions, but need to work from one system.',
    solution:
      'A modular ERP where access is driven by role, and each department gets consistent CRUD interfaces backed by REST APIs.',
    features: [
      'Role-based access control (RBAC).',
      'Authentication and authorization flows.',
      'CRUD interfaces and REST API integration.',
      'Institutional workflows for HR, Accounts, examinations/COE and other administrative modules.',
    ],
    architecture: ['Auth & RBAC', 'Module routing', 'Department modules', 'REST APIs'],
    role: 'Software Development Engineer',
    contribution: 'Developing frontend modules and responsive interfaces for institutional workflows.',
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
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
      'Test evaluation and performance analytics.',
      'Cross-platform application using React Native and Expo.',
    ],
    architecture: ['Expo app shell', 'Role-based navigation', 'Assessment engine', 'Analytics'],
    role: 'Software Development Engineer',
    contribution: 'Architected the application structure and developed its core mobile experience.',
    stack: ['React Native', 'Expo', 'JavaScript'],
    // Store links render as badges only when set.
    links: { live: null, repo: null, appStore: null, playStore: null },
  },
];
