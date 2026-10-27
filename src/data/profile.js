/**
 * PROFILE — your name, bio, links and contact copy.
 * Anything marked TODO is a placeholder: replace it before publishing.
 */

export const profile = {
  name: 'Soumi Biswas',
  firstName: 'Soumi',
  initials: 'SB',
  role: 'Software Development Engineer',
  experienceYears: '2+', // TODO: keep this accurate as time passes
  location: 'Kolkata, India',

  headline: "Trusted with the parts that can't go wrong.",
  // Words from the headline set in the accent italic style.
  headlineAccent: "can't go wrong",
  intro:
    "I'm Soumi, a software engineer building interactive web apps, cross-platform mobile apps, real-time dashboards and AI-powered products. Teams hand me systems that people depend on, and I look after each one as if my name is on it.",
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
      "People describe me as loyal and dependable, and I'd like that to be something you can check rather than take on faith. So this site leads with the work: what I was handed, and what I did with it.",
    ],
    enjoys: [
      'Data-rich interfaces',
      'Real-time monitoring dashboards',
      'Cross-platform applications',
      'Scalable and maintainable frontend architecture',
    ],
    // Optional portrait: import photo from '../assets/me.jpg' and set `photo: photo`.
    photo: null,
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
    headline: 'Looking for someone you can count on?',
    text: "I'm open to discussing software engineering opportunities, interesting products, and challenging projects. I reply to every message.", // TODO: keep only what you can promise
  },
};
