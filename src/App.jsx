import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { projects } from './data/projects.js';
import { useActiveSection } from './lib/sections.js';
import Navbar from './components/Navbar.jsx';
import ThreadRail from './components/ThreadRail.jsx';
import Hero from './components/Hero.jsx';
import WorkSection from './components/WorkSection.jsx';
import ReferenceCheck from './components/ReferenceCheck.jsx';
import Skills from './components/Skills.jsx';
import TrackRecord from './components/TrackRecord.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProjectCaseStudy from './components/ProjectCaseStudy.jsx';
import CursorDot from './components/CursorDot.jsx';
import Intro from './components/Intro.jsx';
import SkyDial from './components/SkyDial.jsx';

export default function App() {
  const active = useActiveSection();
  // Case study can be opened from the hero deck, the work cards or the reference check.
  const [openId, setOpenId] = useState(null);
  // Reference-check picks are shared with the contact form.
  const [checks, setChecks] = useState([]);

  const openIndex = projects.findIndex((p) => p.id === openId);
  const step = (delta) => setOpenId(projects[(openIndex + delta + projects.length) % projects.length].id);
  const toggleCheck = (id) => setChecks((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    // reducedMotion="user": transform animations are skipped when the OS asks for reduced motion.
    <MotionConfig reducedMotion="user">
      <Intro>
      <a href="#work" className="sr-only z-50 rounded-full bg-brass px-4 py-2 text-night-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to work
      </a>
      <Navbar active={active} />
      <ThreadRail active={active} />
      <main>
        <Hero onOpenProject={setOpenId} />
        <WorkSection onOpenProject={setOpenId} />
        <Skills />
        <TrackRecord />
        <About />
        <ReferenceCheck selected={checks} onToggle={toggleCheck} onClear={() => setChecks([])} onOpenProject={setOpenId} />
        <Contact checks={checks} />
      </main>
      <Footer />
      <SkyDial />
      <CursorDot />

      <AnimatePresence>
        {openIndex !== -1 && (
          <ProjectCaseStudy
            key="case-study"
            project={projects[openIndex]}
            onClose={() => setOpenId(null)}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </AnimatePresence>
      </Intro>
    </MotionConfig>
  );
}
