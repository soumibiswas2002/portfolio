import { createContext, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile.js';
import { DAWN_SKY, Horizon, Stars, Sun } from './Sky.jsx';

/*
 * First-load intro: a sunrise. A starry night sky warms to dawn as the sun
 * climbs over the hills and the greeting appears. It leaves once the sun is
 * up AND the web fonts are ready, fading into the hero (which continues the
 * same dawn sky). The hero's entrance waits for it via IntroReady.
 * Click or any key skips it. Reduced motion: no intro at all.
 */

const IntroReady = createContext(true);
/** True once the intro has started to leave, so entrance animations can start. */
export const useIntroReady = () => useContext(IntroReady);

const RISE_MS = 2300; // night → sun up
const FONT_GRACE_MS = 600; // longest we wait for web fonts after the sunrise
const EASE_RISE = [0.22, 0.9, 0.3, 1];

function Sunrise() {
  const rise = { duration: RISE_MS / 1000, ease: EASE_RISE };
  return (
    <div className="absolute inset-0 overflow-hidden bg-night-950">
      {/* the sky warms from night to dawn */}
      <motion.div className="absolute inset-0" style={{ background: DAWN_SKY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ...rise, ease: 'easeInOut' }} />
      {/* stars fade as the light comes up */}
      <motion.div className="absolute inset-0 bottom-1/3" initial={{ opacity: 1 }} animate={{ opacity: 0.35 }} transition={{ duration: RISE_MS / 1000, ease: 'easeIn' }}>
        <Stars />
      </motion.div>
      {/* horizon glow spreading out from where the sun comes up */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[70vh]"
        style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 100%, rgba(242,201,96,.55), rgba(236,106,76,.25) 45%, transparent 75%)' }}
        initial={{ opacity: 0, scaleY: 0.4 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={rise}
      />
      {/* the sun climbs from behind the hills */}
      <motion.div
        className="absolute bottom-[12vh] left-1/2 h-36 w-36 sm:h-44 sm:w-44"
        initial={{ x: '-50%', y: '40vh' }}
        animate={{ x: '-50%', y: 0 }}
        transition={rise}
      >
        <Sun className="inset-0" />
      </motion.div>
      <Horizon className="!h-[16vh]" />
    </div>
  );
}

export default function Intro({ children }) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(!reduce);
  // The hero starts its entrance as the intro begins to fade, not after.
  const ready = !show;

  useEffect(() => {
    if (!show) return undefined;
    let alive = true;
    const risen = new Promise((r) => setTimeout(r, RISE_MS + 200));
    // Leave when the fonts are in, or shortly after sunrise if they are slow.
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const grace = risen.then(() => new Promise((r) => setTimeout(r, FONT_GRACE_MS)));
    Promise.race([Promise.all([risen, fonts]), grace]).then(() => alive && setShow(false));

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
            className="fixed inset-0 z-[90] cursor-pointer"
            exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          >
            <Sunrise />
            <div aria-hidden="true" className="absolute inset-x-0 top-[28%] flex flex-col items-center px-6 text-center text-cream">
              <motion.p
                className="font-mono text-[0.6875rem] uppercase tracking-[0.3em] text-brass-light"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Hello, I&rsquo;m
              </motion.p>
              <motion.p
                className="mt-4 font-display text-5xl font-semibold tracking-[-0.04em] sm:text-7xl"
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.8, duration: 1, ease: EASE_RISE }}
              >
                {profile.name}
              </motion.p>
              <motion.p
                className="mt-3 font-serif text-xl italic text-cream/75 sm:text-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.9 }}
              >
                {profile.role}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroReady.Provider>
  );
}
