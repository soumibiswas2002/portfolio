/**
 * PROFILE — your name, bio, links and contact copy.
 * Anything marked TODO is a placeholder: replace it before publishing.
 */

export const profile = {
  name: 'Soumi Biswas',
  firstName: 'Soumi',
  initials: 'SB',
  role: 'Software Development Engineer',
  experienceYears: '2.8+', // keep this accurate as time passes
  location: 'Kolkata, India',

  headline: 'Building clean, scalable web and mobile apps.',
  // Words from the headline set in the accent italic style.
  headlineAccent: 'web and mobile apps',
  intro:
    "I'm Soumi, a Software Development Engineer with 2.8+ years of experience building enterprise web applications, cross-platform mobile apps, real-time dashboards and AI-powered products with React, React Native and Node.js.",
  highlights: ['React.js', 'React Native', 'Node.js', 'Real-time systems', 'AI-powered applications'],

  email: 'soumiisnoone@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/soumi-biswas2002',
    github: 'https://github.com/soumibiswas2002',
    // Put your résumé at /public/resume.pdf (a placeholder is there now),
    // or set this to null to hide every résumé button.
    resume: '/resume.pdf',
  },

  about: {
    paragraphs: [
      "I'm a software developer who enjoys turning complex requirements into intuitive, usable products. My experience spans enterprise dashboards, real-time systems, examination platforms, and cross-platform mobile applications.",
      "I care about clean structure, clear interfaces and code the next developer can pick up easily. This site focuses on the work itself: the problem, my role and the result.",
    ],
    enjoys: [
      'Data-rich interfaces',
      'Real-time monitoring dashboards',
      'Cross-platform applications',
      'Scalable and maintainable frontend architecture',
    ],
    // YOUR PHOTO (About section): save it as public/photo.png, then change this
    // line to  photo: '/photo.png',  (portrait, about 4:5, at least 640×800 px).
    // Leave it null to show the initials card instead.
    photo: '/photo.png',
    // Off the clock. icon: 'family' | 'learning' | 'swimming' | 'gardening'
    hobbies: [
      {
        icon: 'family',
        title: 'Helping my mother',
        text: 'Family comes first. Showing up for the people at home is where showing up for a team starts.',
      },
      {
        icon: 'learning',
        title: 'Learning something hard',
        text: "I like picking up something new and challenging, especially when I don't understand it yet.",
      },
      {
        icon: 'swimming',
        title: 'Swimming',
        text: 'Lap after lap. Steady effort, and a clear head afterwards.',
      },
      {
        icon: 'gardening',
        title: 'Gardening',
        text: 'Patience, daily care, and watching small things grow. Try watering this one.',
      },
    ],
  },

  contact: {
    headline: "Let's build something together.",
    text: "I'm open to software engineering opportunities, interesting products and challenging projects.",
  },
};
