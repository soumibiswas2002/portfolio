import { useEffect, useRef } from 'react';
import { interpolate, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { palette } from '../lib/palette.js';

/*
 * A small sky in the corner that follows the page's day cycle. Each phase is
 * pinned to a section: dawn over the hero, day through the work, golden hour
 * at About, sunset at Q&A and night at Contact, where the moon comes up.
 * Purely decorative.
 */

const W = 76;
const H = 42;
const R = 30; // radius of the sun's path, centred on the horizon
const CX = W / 2;
const CY = H - 4;

// Phase → section whose arrival (mid-screen) starts it.
const PHASES = [
  ['day', 'work'],
  ['afternoon', 'experience'],
  ['golden', 'about'],
  ['sunset', 'check'],
  ['night', 'contact'],
];
const SKY = { dawn: '#96583A', day: '#C4DCF2', golden: '#F2D9B5', sunset: '#E58A5C', dusk: '#1C3236', night: palette.night[900] };

const onArc = (t) => {
  const a = Math.PI * (1 - t); // east (left) → west (right)
  return { x: CX + R * Math.cos(a), y: CY - R * Math.sin(a) };
};

/** Scroll share (0–1) at which each phase begins, from the live layout. */
function measure() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const at = {};
  for (const [phase, id] of PHASES) {
    const el = document.getElementById(id);
    at[phase] = el ? Math.min(1, Math.max(0, (el.offsetTop - window.innerHeight * 0.5) / max)) : 1;
  }
  return at;
}

function build(measured) {
  // interpolate() needs strictly rising stops, so space any that collide.
  const at = {};
  let prev = 0;
  for (const [phase] of PHASES) {
    prev = Math.max(measured[phase], prev + 0.001);
    at[phase] = prev;
  }
  const night = Math.min(at.night, 0.97);
  return {
    sun: interpolate([0, night], [0.08, 1.06], { clamp: true }),
    moon: interpolate([night, 1], [-0.05, 0.3], { clamp: true }),
    moonOpacity: interpolate([night - 0.015, night + 0.03], [0, 1], { clamp: true }),
    sky: interpolate(
      [0, at.day, at.afternoon, at.golden, at.sunset, night, night + 0.02],
      [SKY.dawn, SKY.day, SKY.day, SKY.golden, SKY.sunset, SKY.dusk, SKY.night],
      { clamp: true },
    ),
  };
}

export default function SkyDial() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });
  // Interpolators live in a ref so the transforms below always use the latest layout.
  const fx = useRef(build({ day: 0.1, afternoon: 0.4, golden: 0.55, sunset: 0.7, night: 0.85 }));

  useEffect(() => {
    const update = () => {
      fx.current = build(measure());
      p.set(scrollYProgress.get() + 1e-6); // nudge so the dial redraws with the new stops
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [p, scrollYProgress]);

  const sunX = useTransform(p, (v) => onArc(fx.current.sun(v)).x);
  const sunY = useTransform(p, (v) => onArc(fx.current.sun(v)).y);
  const moonX = useTransform(p, (v) => onArc(fx.current.moon(v)).x);
  const moonY = useTransform(p, (v) => onArc(fx.current.moon(v)).y);
  const moonCutX = useTransform(moonX, (x) => x + 2.4);
  const moonCutY = useTransform(moonY, (y) => y - 1.6);
  const moonOpacity = useTransform(p, (v) => fx.current.moonOpacity(v));
  const sky = useTransform(p, (v) => fx.current.sky(v));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-3 right-3 z-30 origin-bottom-right scale-75 overflow-hidden sm:bottom-4 sm:right-4 sm:scale-100 rounded-t-full rounded-b-xl border border-white/30 shadow-card ring-1 ring-ink/10 print:hidden"
      style={{ width: W, height: H }}
    >
      <motion.div className="absolute inset-0" style={{ backgroundColor: sky }} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0">
        <motion.g style={{ opacity: moonOpacity }} fill={palette.cream}>
          <circle cx="14" cy="14" r="0.9" />
          <circle cx="30" cy="8" r="0.7" />
          <circle cx="52" cy="12" r="0.9" />
          <circle cx="62" cy="24" r="0.7" />
          <circle cx="22" cy="26" r="0.6" />
        </motion.g>
        <motion.circle r="6" cx={sunX} cy={sunY} fill={palette.brass.light} stroke={palette.brass.DEFAULT} strokeWidth="1.5" />
        <motion.g style={{ opacity: moonOpacity }}>
          <motion.circle r="5" cx={moonX} cy={moonY} fill={palette.cream} />
          <motion.circle r="4.4" cx={moonCutX} cy={moonCutY} fill={palette.night[900]} />
        </motion.g>
        {/* horizon */}
        <rect x="0" y={CY} width={W} height={H - CY} fill={palette.night[950]} />
      </svg>
    </div>
  );
}
