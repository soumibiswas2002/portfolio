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
    question: 'Have you worked with live, real-time data?',
    short: 'Real-time data',
    answer:
      "Yes. I've built dashboards that show live sensor data and alerts to operators, where freshness and clarity come first.",
    proof: [
      { text: 'Dashboard interfaces for live truck, sensor and road-section monitoring.', project: 'iot-truck' },
      { text: 'Collision alerts visualised as they happen over WebSocket, Socket.io and MQTT.', project: 'iot-truck' },
    ],
  },
  {
    id: 'records',
    question: 'Have you handled sensitive data and access control?',
    short: 'Data & access control',
    answer:
      'Yes. The systems I work on hold staff, accounts and examination data, so access rules are part of the design from the start.',
    proof: [
      { text: 'Role-based access control and auth flows across HR, Accounts and COE modules.', project: 'erp' },
      { text: 'Moderators see only the campus departments the superadmin assigns them.', project: 'iqac' },
      { text: "A separate portal for each faculty member to check papers and enter students' marks.", project: 'intellitest' },
    ],
  },
  {
    id: 'ai',
    question: 'Have you built AI-powered features?',
    short: 'AI-powered features',
    answer:
      'Yes, with a human in the loop. AI suggests a mark or a question set, and a person reviews it before it counts.',
    proof: [
      { text: 'AI checks answer sheets and flags unclear answers for faculty review; edits are labelled "Faculty edited".', project: 'intellitest' },
      { text: 'AI-generated aptitude assessments managed by admins.', project: 'benchmarker' },
      { text: 'An AI tutor that gives step-by-step hints instead of direct answers.', project: 'ai-guruji' },
    ],
  },
  {
    id: 'ownership',
    question: 'Can you build an app from the ground up?',
    short: 'Building from scratch',
    answer: 'Yes. I set up the structure of the Benchmarker app, not just individual features.',
    proof: [
      { text: 'Architected the application structure and core mobile experience.', project: 'benchmarker' },
      { text: 'Built the IQAC Progress Portal end to end, frontend and backend.', project: 'iqac' },
      { text: 'Built the AI Guruji study app end to end.', project: 'ai-guruji' },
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
    question: 'How have you grown in your roles?',
    short: 'Career growth',
    answer:
      'Steadily. I go deep with a team and its systems, and take on more responsibility over time.',
    proof: [
      { text: 'Over two years at IEMA R&D, from intern to developer, across IoT, EdTech and web projects.' },
      { text: 'Moved straight into a broader role with ERP and mobile ownership, with no gap in between.' },
    ],
  },
];

export const principles = [
  {
    title: 'I go deep.',
    text: "I'd rather understand one system properly than skim across many. Context makes for better software.",
    practice: 'Continuous industry experience since March 2024.',
  },
  {
    title: 'I say what I will do, then do it.',
    text: 'Small promises kept every week matter more than big ones made once.',
    practice: 'Ask the people I have worked with. Contact details are available on request.',
  },
  {
    title: 'I take care with data.',
    text: "Other people's data, access and code deserve extra care.",
    practice: 'Role-based access in the ERP; faculty can review and edit any AI mark in AI Copy Correction.',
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
