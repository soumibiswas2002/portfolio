import { createContext, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';
import { accentOf } from './accents.js';

/*
 * First-load intro: a bound bundle of pages riffled by a thumb, like a
 * flip-book, with a 0→100 counter. It leaves once the pages have flipped AND
 * the web fonts are ready, then lifts away; the hero's entrance waits for it
 * via IntroReady. Click or any key skips it. Reduced motion: no intro at all.
 */

const IntroReady = createContext(true);
/** True once the intro has gone, so entrance animations can start. */
export const useIntroReady = () => useContext(IntroReady);

const PAGES = 20;
const LEAD = 0.2; // pause before the first flip (s)
const SPAN = 1.05; // time from first to last flip start (s)
const FLIP = 0.38; // one page turn (s)
const FONT_GRACE_MS = 600; // longest we wait for web fonts after the flips
// Flips overlap and speed up, like a thumb letting a bundle of pages go.
const startOf = (i) => LEAD + SPAN * Math.pow(i / (PAGES - 1), 0.85);
const FLIPPED_MS = (startOf(PAGES - 1) + FLIP) * 1000;

function Page({ index }) {
  const project = projects[index % projects.length];
  const a = accentOf(project);
  // Pages share one 3D space, so tiny z offsets keep the stack ordered.
  const z = (PAGES - index) * 0.3;
  return (
    <motion.div
      className="absolute inset-0 origin-left [transform-style:preserve-3d]"
      initial={{ rotateY: 0, z }}
      animate={{ rotateY: -176 + index * 0.15, z: index * 0.3 }}
      transition={{ delay: startOf(index), duration: FLIP, ease: [0.55, 0.05, 0.3, 1] }}
    >
      {/* front: a little document in the project's colour */}
      <div className="absolute inset-0 overflow-hidden rounded-r-md rounded-l-sm bg-paper p-4 shadow-[0_1px_2px_rgba(0,0,0,.25)] [backface-visibility:hidden]">
        <div className={`h-2.5 w-14 rounded-full ${a.bg}`} />
        <p className="mt-3 font-mono text-[0.625rem] tracking-widest text-ink-muted">{project.number}</p>
        <p className="mt-1 font-display text-[0.95rem] font-semibold leading-tight text-ink">{project.title}</p>
        <div className="mt-4 space-y-1.5">
          {[100, 92, 97, 70, 88, 60].map((w, k) => (
            <div key={k} className="h-1.5 rounded-full bg-ink/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className={`mt-4 h-14 rounded-md ${a.tint}`} />
        <span className="absolute bottom-2.5 right-3 font-mono text-[0.5625rem] text-ink-muted">{String(index + 1).padStart(2, '0')}</span>
      </div>
      {/* back: the reverse of the sheet */}
      <div className="absolute inset-0 rounded-l-md rounded-r-sm bg-cream [backface-visibility:hidden] [transform:rotateY(180deg)]" />
    </motion.div>
  );
}

function Counter() {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / FLIPPED_MS);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 2))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <span className="tabular-nums">{String(n).padStart(3, '0')}</span>;
}

/** The sheet left on top once every page has been riffled over. */
function TitlePage() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between rounded-r-md rounded-l-sm bg-paper p-5 shadow-[0_1px_2px_rgba(0,0,0,.25)]">
      <div className="spectrum h-1 w-12 rounded-full" />
      <div>
        <p className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-ink-muted">Portfolio</p>
        <p className="mt-1.5 font-display text-2xl font-semibold leading-none tracking-tight text-ink">{profile.name}</p>
        <p className="mt-1 font-serif text-lg italic leading-tight text-ink-soft">{profile.role}</p>
      </div>
      <p className="font-mono text-[0.5625rem] tracking-widest text-ink-muted">{String(projects.length).padStart(2, '0')} projects inside</p>
    </div>
  );
}

function Bundle() {
  return (
    // Glides right as pages turn, so the opening book stays centred.
    <motion.div
      className="relative h-[14rem] w-[10.5rem] [perspective:1400px] sm:h-[19rem] sm:w-[14.5rem]"
      initial={{ x: 0 }}
      animate={{ x: '50%' }}
      transition={{ delay: LEAD, duration: SPAN + FLIP, ease: [0.45, 0, 0.25, 1] }}
    >
      {/* the thickness of the bundle under the pages */}
      <div className="absolute inset-0 translate-x-1 translate-y-1.5 rounded-md bg-cream/70" />
      <div className="absolute inset-0 translate-x-0.5 translate-y-[3px] rounded-md bg-cream/90" />
      <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(12deg)_rotateZ(-2deg)]">
        <TitlePage />
        {Array.from({ length: PAGES }, (_, i) => (
          <Page key={i} index={i} />
        ))}
      </div>
      {/* binding clip on the spine */}
      <div className="absolute -left-1.5 top-1/2 h-16 w-3 -translate-y-1/2 rounded-full bg-brass shadow-md" />
    </motion.div>
  );
}

export default function Intro({ children }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(!reduce);
  // The hero starts its entrance as the cover begins to lift, not after.
  const ready = !show;

  useEffect(() => {
    if (!show) return undefined;
    let alive = true;
    const flipped = new Promise((r) => setTimeout(r, FLIPPED_MS + 150));
    // Leave when the fonts are in, or shortly after the flips if they are slow.
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const grace = flipped.then(() => new Promise((r) => setTimeout(r, FONT_GRACE_MS)));
    Promise.race([Promise.all([flipped, fonts]), grace]).then(() => alive && setShow(false));

    const skip = () => setShow(false);
    window.addEventListener('keydown', skip);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      alive = false;
      window.removeEventListener('keydown', skip);
      document.documentElement.style.overflow = '';
    };
  }, [show]);

  return (
    <IntroReady.Provider value={ready}>
      {children}
      <AnimatePresence>
        {show && (
          <motion.div
            key="intro"
            role="status"
            aria-label="Loading portfolio"
            onClick={() => setShow(false)}
            className="fixed inset-0 z-[90] grid cursor-pointer place-items-center bg-night-900"
            exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          >
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
            <motion.div
              className="relative flex flex-col items-center"
              exit={{ opacity: 0, y: -40, transition: { duration: 0.35 } }}
              aria-hidden="true"
            >
              <Bundle />
              <div className="mt-10 flex w-[16rem] items-center justify-between font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-cream/60 sm:w-[20rem]">
                <span>Opening portfolio</span>
                <span className="text-brass-light">
                  <Counter />
                </span>
              </div>
              <div className="mt-3 h-px w-[16rem] overflow-hidden bg-white/10 sm:w-[20rem]">
                <motion.div
                  className="spectrum h-full origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: FLIPPED_MS / 1000, ease: [0.3, 0.6, 0.4, 1] }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroReady.Provider>
  );
}
