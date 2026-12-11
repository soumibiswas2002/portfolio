import { motion } from 'framer-motion';
import { SECTIONS } from '../lib/sections.js';
import { accent } from './accents.js';
import { palette } from '../lib/palette.js';

/**
 * "The thread": a fixed rail on wide screens. It fills as you scroll, and each
 * section's knot is tied (filled) once you've reached it. Knots double as links.
 */
export default function ThreadRail({ active }) {
  const activeIndex = SECTIONS.findIndex((s) => s.id === active);

  return (
    <nav aria-label="Section progress" className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <div className="relative py-1">
        <span aria-hidden="true" className="absolute bottom-0 left-[6px] top-0 w-px bg-ink/20" />
        {/* Filled up to the active knot (scroll progress itself is shown in the navbar). */}
        <span
          aria-hidden="true"
          style={{ transform: `scaleY(${Math.max(activeIndex, 0) / (SECTIONS.length - 1)})` }}
          className="absolute bottom-0 left-[6px] top-0 w-px origin-top bg-gradient-to-b from-teal via-sky to-brass transition-transform duration-500"
        />
        <ul className="relative flex flex-col gap-7">
          {SECTIONS.map((s, i) => {
            const tied = i <= activeIndex;
            const { hex } = accent(s.color);
            return (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={s.id === active ? 'location' : undefined} className="group flex items-center gap-3 rounded-full">
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: s.id === active ? 1.35 : 1 }}
                    style={{ borderColor: hex, backgroundColor: tied ? hex : palette.cream }}
                    className="block h-[13px] w-[13px] rounded-full border-2 transition-colors duration-300"
                  />
                  <span className="pointer-events-none whitespace-nowrap rounded-full bg-night-900 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-wider text-cream opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    {s.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
