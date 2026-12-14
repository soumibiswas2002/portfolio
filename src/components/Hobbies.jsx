import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, HeartHandshake, Mountain, Sprout, Waves } from 'lucide-react';
import { profile } from '../data/profile.js';
import Reveal from './Reveal.jsx';
import { palette } from '../lib/palette.js';
import { SubHeading } from './SectionHeading.jsx';
import { accent, rotate } from './accents.js';

const ICONS = { family: HeartHandshake, learning: Mountain, swimming: Waves, gardening: Sprout };
const STAGES = ['Seedling', 'Sprouting', 'Growing', 'Thriving', 'In bloom'];

// Leaves added one per watering: [x, y, rotation]
const LEAVES = [
  [-1, 70, -35],
  [1, 58, 35],
  [-1, 46, -30],
  [1, 36, 30],
];

/** A small plant that grows each time the visitor waters it. */
function Plant() {
  const [stage, setStage] = useState(0);
  const max = LEAVES.length;
  const stemTop = 84 - stage * 12;

  return (
    <div className="mt-4 flex items-end gap-4">
      <svg viewBox="0 0 80 110" className="h-24 w-auto shrink-0" aria-hidden="true">
        <motion.line x1="40" x2="40" y1="88" initial={{ y2: 84 }} animate={{ y2: stemTop }} stroke={palette.moss.dark} strokeWidth="3" strokeLinecap="round" />
        <AnimatePresence>
          {LEAVES.slice(0, stage).map(([side, y, rot], i) => (
            <motion.ellipse
              key={i}
              cx={40 + side * 10}
              cy={y}
              rx="10"
              ry="5"
              fill={palette.moss.DEFAULT}
              transform={`rotate(${rot} ${40 + side * 10} ${y})`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              style={{ originX: side < 0 ? 1 : 0, originY: 0.5 }}
            />
          ))}
        </AnimatePresence>
        {stage === max && (
          <motion.circle cx="40" cy={stemTop - 5} r="6" fill={palette.rose.DEFAULT} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }} />
        )}
        <path d="M22 88 h36 l-5 20 h-26 z" fill={palette.clay.DEFAULT} />
        <rect x="19" y="84" width="42" height="6" rx="2" fill={palette.clay.dark} />
      </svg>
      <div>
        <p className="font-mono text-[0.625rem] uppercase tracking-widest text-moss-dark" aria-live="polite">
          {STAGES[stage]}
        </p>
        <button
          type="button"
          onClick={() => setStage((s) => (s === max ? 0 : s + 1))}
          className={`mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:border-moss-dark ${accent('moss').chip}`}
        >
          <Droplets size={13} aria-hidden="true" />
          {stage === max ? 'Start again' : 'Water it'}
        </button>
      </div>
    </div>
  );
}

export default function Hobbies() {
  const { hobbies } = profile.about;
  if (!hobbies?.length) return null;

  return (
    <div className="mt-20">
      <SubHeading title="Off the clock" intro="The same person, away from the keyboard." />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {hobbies.map((h, i) => {
          const Icon = ICONS[h.icon] || Sprout;
          const a = rotate(i + 3);
          return (
            <Reveal as="li" key={h.title} delay={i * 0.06} className={`group flex flex-col rounded-[1.75rem] border ${a.ring} ${a.tint} p-6 transition duration-300 hover:-translate-y-1 hover:shadow-card`}>
              <span className={`grid h-11 w-11 place-items-center rounded-full ${a.solid} text-white transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110`}>
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-xl font-semibold tracking-tight text-night-900">{h.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.text}</p>
              {h.icon === 'gardening' && <Plant />}
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
