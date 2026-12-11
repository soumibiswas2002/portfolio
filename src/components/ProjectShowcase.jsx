import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects.js';
import ProjectPreview from './ProjectPreview.jsx';
import { accentOf } from './accents.js';
import { useIntroReady } from './Intro.jsx';

/*
 * Hero centrepiece: a deck of project screens. The front card is the live
 * preview of one project; the next two peek out behind it in their colours.
 * The deck advances on its own (the active tab's progress bar is the timer),
 * pauses on hover/focus or when off-screen, can be swiped, and clicking the
 * front card opens that project's case study.
 */

const DWELL_MS = 4800;
const VISIBLE = 3;
const SWIPE_PX = 60;
const SPRING = { type: 'spring', stiffness: 220, damping: 28 };

// Resting pose for a card `depth` places behind the front one.
const pose = (depth) => ({
  x: depth * 22,
  y: depth * -26,
  scale: 1 - depth * 0.07,
  rotate: depth * 2.5,
  opacity: depth === 0 ? 1 : 0.9 - depth * 0.25,
});

function Card({ project, depth, onOpen, onSwipe, reduce }) {
  const a = accentOf(project);
  const front = depth === 0;
  const dragged = useRef(false);

  return (
    <motion.div
      initial={reduce ? false : { ...pose(VISIBLE), opacity: 0 }}
      animate={pose(depth)}
      exit={reduce ? { opacity: 0 } : { x: -140, y: 30, rotate: -10, opacity: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }}
      transition={reduce ? { duration: 0 } : SPRING}
      style={{ zIndex: VISIBLE - depth, transformOrigin: '50% 100%' }}
      drag={front && !reduce ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      onDragStart={() => (dragged.current = true)}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > SWIPE_PX) onSwipe(info.offset.x < 0 ? 1 : -1);
      }}
      className="absolute inset-x-0 bottom-0"
      aria-hidden={!front}
    >
      <button
        type="button"
        tabIndex={front ? 0 : -1}
        onClick={() => {
          // A swipe ends with a click; don't treat it as "open".
          if (dragged.current) return void (dragged.current = false);
          if (front) onOpen(project.id);
        }}
        aria-label={`Project ${project.number}: ${project.title}. Open case study.`}
        className={`group block w-full overflow-hidden rounded-2xl border bg-paper text-left shadow-lift ${front ? 'cursor-pointer border-white/20' : 'pointer-events-none border-white/10'}`}
      >
        <span className={`flex items-center gap-2 px-3 py-2 ${a.solid}`}>
          <span className="font-mono text-[0.625rem] font-semibold tracking-widest opacity-80">{project.number}</span>
          <span className="truncate text-[0.8125rem] font-semibold">{project.title}</span>
          <ArrowUpRight size={15} aria-hidden="true" className="ml-auto shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
        <ProjectPreview project={project} className="pointer-events-none select-none" />
      </button>
    </motion.div>
  );
}

export default function ProjectShowcase({ onOpen }) {
  const reduce = useReducedMotion();
  const ready = useIntroReady();
  const root = useRef(null);
  const inView = useInView(root, { amount: 0.3 });
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const n = projects.length;
  const step = (dir) => setActive((i) => (i + dir + n) % n);
  const running = ready && !reduce && inView && !hovered && !focused;
  const current = projects[active];
  const deck = Array.from({ length: VISIBLE }, (_, d) => projects[(active + d) % n]);

  return (
    <figure
      ref={root}
      className="relative mx-auto w-full max-w-[28rem]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      {/* Deck: room above the front card for the two peeking behind it. */}
      <div className="relative mr-10 mt-14 aspect-[16/11.4]">
        <AnimatePresence initial={false}>
          {deck
            .map((p, d) => <Card key={p.id} project={p} depth={d} onOpen={onOpen} onSwipe={step} reduce={reduce} />)
            .reverse()}
        </AnimatePresence>
      </div>

      <figcaption className="mt-5">
        <p aria-live="polite" className="min-h-[2.75rem] text-sm text-cream/70">
          <span className={`font-mono text-[0.625rem] uppercase tracking-widest ${accentOf(current).light}`}>
            {current.category} · {current.domain}
          </span>
          <span className="mt-0.5 block">
            {reduce ? 'Pick a project below, then open its case study.' : 'Swipe or pick a project. Click the card to open its case study.'}
          </span>
        </p>

        <div className="mt-3 grid grid-cols-6 gap-1.5" role="group" aria-label="Choose a project">
          {projects.map((p, i) => {
            const on = i === active;
            const a = accentOf(p);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show project ${p.number}: ${p.title}`}
                aria-pressed={on}
                className="group relative pt-3 text-left"
              >
                <span className="block h-1 overflow-hidden rounded-full bg-white/10">
                  {on && (
                    <span
                      key={`${p.id}-${active}`}
                      className={`block h-full origin-left rounded-full ${a.bg}`}
                      style={
                        reduce
                          ? undefined
                          : { animation: `showcase-progress ${DWELL_MS}ms linear forwards`, animationPlayState: running ? 'running' : 'paused' }
                      }
                      onAnimationEnd={() => step(1)}
                    />
                  )}
                </span>
                <span className={`mt-1.5 block font-mono text-[0.625rem] tracking-widest transition-colors ${on ? 'text-cream' : 'text-cream/40 group-hover:text-cream/70'}`}>
                  {p.number}
                </span>
              </button>
            );
          })}
        </div>
      </figcaption>
    </figure>
  );
}
