/**
 * SKILLS — grouped, no proficiency percentages.
 * A skill whose name matches a project's `stack` entry (case-insensitive)
 * automatically shows which projects used it.
 * color: accent name from components/accents.js; icon: set in components/Skills.jsx.
 */

export const skillGroups = [
  {
    id: 'frontend',
    color: 'sky',
    label: 'Frontend',
    note: 'Where most of my work lives.',
    items: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI development'],
  },
  {
    id: 'react',
    color: 'violet',
    label: 'React ecosystem',
    note: 'State, structure and mobile.',
    items: ['React Hooks', 'Redux', 'Context API', 'React Native', 'Expo'],
  },
  {
    id: 'realtime',
    color: 'clay',
    label: 'APIs & real-time systems',
    note: 'Moving data to the screen, live.',
    items: ['REST APIs', 'WebSocket', 'Socket.io', 'MQTT'],
  },
  {
    id: 'backend',
    color: 'moss',
    label: 'Backend & data',
    note: 'Enough of the server to build end to end.',
    items: ['Node.js', 'Express.js', 'MongoDB', 'SQL', 'DBMS', 'Data Integration', 'Data Processing'],
  },
  {
    id: 'core',
    color: 'rose',
    label: 'Languages & fundamentals',
    note: 'The foundations underneath it all.',
    items: ['JavaScript', 'C++', 'Data Structures & Algorithms', 'Debugging', 'API Integration'],
  },
  {
    id: 'tools',
    color: 'brass',
    label: 'Engineering tools',
    note: 'The day-to-day workbench.',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'ChatGPT', 'Claude Code', 'Microsoft Copilot'],
  },
];
