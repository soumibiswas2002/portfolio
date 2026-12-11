import Reveal from './Reveal.jsx';
import { accent } from './accents.js';
import { SECTIONS } from '../lib/sections.js';

const sectionOf = (id) => {
  const index = SECTIONS.findIndex((s) => s.id === id);
  if (index === -1) {
    if (import.meta.env.DEV) console.warn(`SectionHeading: "${id}" is not in SECTIONS`);
    return { number: null, color: undefined };
  }
  return { number: String(index).padStart(2, '0'), color: SECTIONS[index].color };
};

/**
 * "01 · The work" kicker: colour swatch, number and label, then a hairline.
 * Number and colour come from the section's place in SECTIONS (lib/sections.js).
 */
export function Kicker({ section, label, tone = 'light' }) {
  const { number, color } = sectionOf(section);
  const dark = tone === 'dark';
  return (
    <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] ${dark ? 'text-cream/70' : 'text-ink-soft'}`}>
      <span className={`h-2.5 w-2.5 rounded-[3px] ${accent(color).bg}`} aria-hidden="true" />
      {number ? `${number} · ${label}` : label}
      <span className={`h-px w-12 ${dark ? 'bg-white/15' : 'bg-ink/15'}`} aria-hidden="true" />
    </p>
  );
}

/**
 * Editorial section header: kicker, a large display title, and an optional
 * intro set beside it on wide screens. The title's id is `${section}-title`.
 */
export default function SectionHeading({ section, kicker, title, intro, tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  return (
    <Reveal className={`mb-12 grid gap-6 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-10 ${className}`}>
      <div className="lg:col-span-7">
        <Kicker section={section} label={kicker} tone={tone} />
        <h2
          id={`${section}-title`}
          className={`mt-5 font-display text-[2.6rem] font-semibold leading-[1] tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem] ${dark ? 'text-cream' : 'text-night-900'}`}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p className={`max-w-xl text-lg leading-relaxed lg:col-span-5 lg:pb-2 ${dark ? 'text-cream/70' : 'text-ink-soft'}`}>{intro}</p>
      )}
    </Reveal>
  );
}

/** Smaller heading for a block inside a section (Credentials, How I work, Off the clock). */
export function SubHeading({ title, intro }) {
  return (
    <Reveal>
      <h3 className="font-display text-3xl font-semibold tracking-tight text-night-900 sm:text-4xl">{title}</h3>
      {intro && <p className="mt-2 text-ink-soft">{intro}</p>}
    </Reveal>
  );
}

/** Italic serif accent used inside display headings, in the section's colour. */
export function Accent({ children, color = 'brass', tone = 'light' }) {
  const a = accent(color);
  return <em className={`font-serif font-normal italic tracking-[-0.01em] ${tone === 'dark' ? a.light : a.text}`}>{children}</em>;
}
