/**
 * SKILLS — grouped, no proficiency percentages.
 * A skill whose name matches a project's `stack` entry (case-insensitive)
 * automatically shows which projects used it.
 */

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    note: 'Where most of my work lives.',
    items: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI development'],
  },
  {
    id: 'react',
    label: 'React ecosystem',
    note: 'State, structure and mobile.',
    items: ['React Hooks', 'Redux', 'Context API', 'React Native', 'Expo'],
  },
  {
    id: 'realtime',
    label: 'APIs & real-time systems',
    note: 'Moving data to the screen, live.',
    items: ['REST APIs', 'WebSocket', 'Socket.io', 'MQTT'],
  },
  {
    id: 'backend',
    label: 'Backend & data',
    note: 'Enough of the server to build end to end.',
    items: ['Node.js', 'Express.js', 'MongoDB', 'SQL'],
  },
  {
    id: 'tools',
    label: 'Engineering tools',
    note: 'The day-to-day workbench.',
    items: ['Git', 'GitHub', 'VS Code', 'AI-assisted development tools'],
  },
];
