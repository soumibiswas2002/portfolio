import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from '../data/projects.js';
import { accentOf } from './accents.js';

/*
 * Hero centrepiece: a key ring where each key is a project someone trusted me
 * with. Keys sway gently; hover/focus steadies a key and names it; click or
 * Enter opens that project's case study. ViewBox is 420×400.
 */

const RING = { x: 210, y: 70, r: 54 };
const ANGLES = [-46, -16, 16, 46];
const LENGTHS = [204, 262, 230, 200];
const BG = '#0F2E26';

function Key({ project, index, active, onActivate, onOpen }) {
  const reduce = useReducedMotion();
  const { key: fill, keyEdge: edge } = accentOf(project);
  const theta = ANGLES[index % ANGLES.length];
  const len = LENGTHS[index % LENGTHS.length];
  const rad = (theta * Math.PI) / 180;
  const ax = RING.x + RING.r * Math.sin(rad);
  const ay = RING.y + RING.r * Math.cos(rad);
  const rest = -theta;

  // Opacity / y get a one-off entrance; only rotation loops (the sway).
  const enter = { duration: 0.6, delay: 0.4 + index * 0.1 };
  const animate = reduce
    ? { rotate: rest, transition: { default: enter } }
    : active
      ? { rotate: rest * 0.55, scale: 1.05, transition: { default: enter, rotate: { type: 'spring', stiffness: 160, damping: 14 }, scale: { duration: 0.2 } } }
      : {
          rotate: [rest - 2.5, rest + 2.5, rest - 2.5],
          scale: 1,
          transition: { default: enter, rotate: { duration: 4.5 + index * 0.7, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 0.2 } },
        };

  return (
    <g transform={`translate(${ax} ${ay})`}>
      <motion.g
        role="button"
        tabIndex={0}
        aria-label={`Key ${project.number}: ${project.title}, trusted with ${project.trustedWith}. Open case study.`}
        initial={{ rotate: rest, opacity: 0, y: -12 }}
        animate={{ ...animate, opacity: 1, y: 0 }}
        style={{ originX: 0.5, originY: 0 }}
        onMouseEnter={() => onActivate(project.id)}
        onMouseLeave={() => onActivate(null)}
        onFocus={() => onActivate(project.id)}
        onBlur={() => onActivate(null)}
        onClick={() => onOpen(project.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(project.id);
          }
        }}
        className="cursor-pointer outline-none [&:focus-visible_.key-bow]:stroke-cream [&:focus-visible_.key-bow]:[stroke-width:3]"
      >
        {/* split ring link */}
        <circle cy="8" r="8" fill="none" stroke={fill} strokeWidth="3" />
        {/* bow */}
        <circle className="key-bow" cy="46" r="27" fill={fill} stroke={edge} strokeWidth="1.5" />
        <circle cy="31" r="5.5" fill={BG} />
        <text y="62" textAnchor="middle" fontFamily="'Bricolage Grotesque', sans-serif" fontWeight="800" fontSize="17" fill={BG}>
          {project.number}
        </text>
        {/* collar + shaft */}
        <rect x="-12" y="76" width="24" height="9" rx="2.5" fill={fill} stroke={edge} strokeWidth="1.5" />
        <rect x="-7" y="84" width="14" height={len - 84} rx="3" fill={fill} stroke={edge} strokeWidth="1.5" />
        <line x1="0" y1="96" x2="0" y2={len - 12} stroke={edge} strokeOpacity="0.55" strokeWidth="1.5" />
        {/* teeth */}
        <path
          d={`M7 ${len - 52} h13 v10 h-6 v6 h12 v10 h-10 v6 h6 v10 h-15 z`}
          fill={fill}
          stroke={edge}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.g>
    </g>
  );
}

export default function KeyRing({ onOpen }) {
  const [active, setActive] = useState(null);
  const activeProject = projects.find((p) => p.id === active);

  return (
    <figure className="relative mx-auto w-full max-w-[26rem]">
      <svg viewBox="0 0 420 400" className="block h-auto w-full overflow-visible" role="group" aria-label="Key ring: one key per project. Select a key to open its case study.">
        {/* leather fob */}
        <g transform="rotate(-24 150 40)">
          <rect x="84" y="22" width="78" height="34" rx="17" fill="#7A4A32" />
          <rect x="88" y="26" width="70" height="26" rx="13" fill="none" stroke="#E2C47A" strokeOpacity="0.5" strokeDasharray="3 3" />
          <text x="120" y="44" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" fill="#F3EAD3">
            S.B.
          </text>
        </g>
        {/* ring */}
        <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke="#C9A24B" strokeWidth="7" />
        <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke="#F3EAD3" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="30 240" strokeDashoffset="-20" />

        {projects.map((p, i) => (
          <Key key={p.id} project={p} index={i} active={active === p.id} onActivate={setActive} onOpen={onOpen} />
        ))}
      </svg>

      <figcaption aria-live="polite" className="mt-2 min-h-[4.5rem] rounded-2xl border border-cream/10 bg-evergreen-800/60 px-4 py-3 text-sm text-cream/75">
        {activeProject ? (
          <>
            <span className="font-mono text-[0.625rem] uppercase tracking-widest text-brass">Key {activeProject.number} · click to open</span>
            <span className="mt-0.5 block">
              <strong className="font-semibold text-cream">{activeProject.title}</strong>: trusted with {activeProject.trustedWith.toLowerCase()}.
            </span>
          </>
        ) : (
          <>
            <span className="font-mono text-[0.625rem] uppercase tracking-widest text-brass">The key ring</span>
            <span className="mt-0.5 block">Every key here is a system a team handed me. Pick one to see what it opened.</span>
          </>
        )}
      </figcaption>
    </figure>
  );
}
