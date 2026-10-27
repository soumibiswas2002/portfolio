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
      'Developing an institutional ERP platform with role-based workflows and building a React Native assessment application using Expo.',
    details: [
      'Frontend modules and responsive interfaces for HR, Accounts and examination (COE) workflows.',
      'Role-based access flows and REST API integration across ERP modules.',
      'Application structure and core mobile experience for the Benchmarker assessment app.',
    ],
    projects: ['03', '04'],
  },
  {
    id: 'iema-rnd',
    role: 'Software Development Engineer – L1',
    company: 'IEMA Research & Development Pvt. Ltd.',
    shortCompany: 'IEMA R&D',
    location: 'Kolkata, India',
    start: 'September 2024',
    end: 'June 2026',
    from: '2024-09',
    to: '2026-06',
    summary:
      'Worked on real-time IoT dashboards, an AI-assisted examination platform, responsive web interfaces, and application modules.',
    details: [
      'Dashboard interfaces for live truck, sensor and road-section monitoring over WebSocket / MQTT.',
      'Application modules and interfaces for the IntelliTest examination platform.',
    ],
    projects: ['01', '02'],
  },
];
