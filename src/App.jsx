import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    // reducedMotion="user": transform animations are skipped when the OS asks for reduced motion.
    <MotionConfig reducedMotion="user">
      <a href="#work" className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to work
      </a>
      <Navbar />
      <main>
        <Hero />
        <ProjectGallery />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
