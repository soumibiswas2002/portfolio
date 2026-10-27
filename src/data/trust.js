/**
 * TRUST — the personality layer of the site.
 *
 * referenceChecks: questions a visitor can pick in the "Reference check" section.
 *   Each answer is in your own voice; `proof` points at real work. A proof with a
 *   `project` id gets an "Open case study" button. Only write what's true.
 * principles:      how you work. Keep them short and personal.
 * testimonials:    quotes from real people, with their permission. The section
 *                  stays hidden while this list is empty.
 * referencesNote:  shown in the Experience section.
 */

export const referenceChecks = [
  {
    id: 'realtime',
    question: 'Can I trust you with live, safety-related data?',
    short: 'Live, safety-related data',
    answer:
      "Yes. I've built dashboards where the screen is the operator's only view of the road, so freshness and clarity come first.",
    proof: [
      { text: 'Dashboard interfaces for live truck, sensor and road-section monitoring.', project: 'iot-truck' },
      { text: 'Collision alerts visualised as they happen over WebSocket, Socket.io and MQTT.', project: 'iot-truck' },
    ],
  },
  {
    id: 'records',
    question: 'Can I trust you with sensitive records?',
    short: 'Sensitive records',
    answer:
      'Yes. The systems I work on hold staff, accounts and examination data, so access rules are part of the design from the start.',
    proof: [
      { text: 'Role-based access control and auth flows across HR, Accounts and COE modules.', project: 'erp' },
      { text: 'Separate student, faculty, admin and superadmin portals for exam data.', project: 'intellitest' },
    ],
  },
  {
    id: 'ai',
    question: 'Can I trust you with AI that affects people?',
    short: 'AI that affects people',
    answer:
      'Yes, with a human in the loop. AI can suggest a mark or a question set, but a person reviews it before it counts.',
    proof: [
      { text: 'AI-assisted answer evaluation with faculty review and mark overrides.', project: 'intellitest' },
      { text: 'AI-generated aptitude assessments managed by admins.', project: 'benchmarker' },
    ],
  },
  {
    id: 'ownership',
    question: 'Can I trust you to own something from the ground up?',
    short: 'Ownership from day one',
    answer: "Yes. I've been handed the structure of an app, not just a ticket inside it.",
    proof: [
      { text: 'Architected the application structure and core mobile experience.', project: 'benchmarker' },
    ],
  },
  {
    id: 'platforms',
    question: 'Can you work across web and mobile?',
    short: 'Web and mobile',
    answer: 'Yes. Same JavaScript foundations, shipped to browsers and to phones.',
    proof: [
      { text: 'React Native + Expo app for iOS and Android.', project: 'benchmarker' },
      { text: 'React.js web dashboards and enterprise interfaces.', project: 'erp' },
    ],
  },
  {
    id: 'stay',
    question: 'Will you stay and grow with the team?',
    short: 'Staying power',
    answer:
      'That is how I like to work. I go deep with a team and its systems, and take on more as trust builds. My track record shows it.',
    proof: [
      { text: 'Nearly two years at IEMA R&D, across IoT, EdTech and web projects.' },
      { text: 'Moved straight into a broader role with ERP and mobile ownership, with no gap in between.' },
    ],
  },
];

export const principles = [
  {
    title: 'I stay.',
    text: "I'd rather go deep with one team than skim across many. Context compounds, and so does trust.",
    practice: 'Continuous industry experience since September 2024.',
  },
  {
    title: 'I say what I will do, then do it.',
    text: 'Small promises kept every week matter more than big ones made once.',
    practice: 'Ask the people I have worked with. Contact details are available on request.',
  },
  {
    title: 'I protect what I am handed.',
    text: "Other people's data, access and code deserve more care than my own.",
    practice: 'Role-based access in the ERP; faculty review on every AI mark in IntelliTest.',
  },
  {
    title: 'I say "I don\'t know yet."',
    text: 'Raising a risk early is kinder than hiding it until it becomes a problem.',
    practice: 'Human review built into the AI features, instead of hoping the model is right.',
  },
];

export const testimonials = [
  // Only add real quotes, with permission. Example shape:
  // { quote: 'Soumi ...', name: 'Full Name', title: 'Role, Company', relation: 'Managed Soumi at ...' },
];

export const referencesNote = 'References from managers and teammates available on request.'; // TODO: keep only if true
