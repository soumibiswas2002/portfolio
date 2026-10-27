/**
 * PROFILE — your name, bio, links and contact copy.
 * Anything marked TODO is a placeholder: replace it before publishing.
 */

export const profile = {
  name: 'Soumi Biswas',
  initials: 'SB',
  role: 'Software Development Engineer',
  experienceYears: '2+', // TODO: keep this accurate as time passes
  location: 'Kolkata, India',

  headline: 'I build interfaces that bring complex systems to life.',
  // Words from the headline set in the accent italic style.
  headlineAccent: 'complex systems',
  intro:
    'Software engineer focused on interactive web applications, cross-platform mobile experiences, real-time data dashboards, and AI-powered products.',
  highlights: ['React.js', 'React Native', 'JavaScript', 'Real-time systems', 'AI-powered applications'],

  email: 'your.email@example.com', // TODO: your email address
  links: {
    linkedin: 'https://www.linkedin.com/in/your-profile', // TODO
    github: 'https://github.com/your-username', // TODO
    // Put your résumé at /public/resume.pdf (a placeholder is there now),
    // or set this to null to hide every résumé button.
    resume: '/resume.pdf',
  },

  about: {
    paragraphs: [
      "I'm a software developer who enjoys turning complex requirements into intuitive, usable products. My experience spans enterprise dashboards, real-time systems, examination platforms, and cross-platform mobile applications.",
      'I care most about the part of a system people actually touch: live data that reads clearly, workflows that feel obvious, and code underneath that stays easy to change.',
    ],
    enjoys: [
      'Data-rich interfaces',
      'Real-time monitoring dashboards',
      'Cross-platform applications',
      'Scalable and maintainable frontend architecture',
    ],
    // Optional portrait: import photo from '../assets/me.jpg' and set `photo: photo`.
    photo: null,
  },

  contact: {
    headline: 'Have an interesting problem to solve?',
    text: "I'm open to discussing software engineering opportunities, interesting products, and challenging projects.",
  },
};
