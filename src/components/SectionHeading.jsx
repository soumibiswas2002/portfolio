import Reveal from './Reveal.jsx';

/** Section header: small numbered kicker, large display title, optional intro. */
export default function SectionHeading({ id, kicker, title, intro, tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  return (
    <Reveal className={`mb-12 max-w-3xl md:mb-16 ${className}`}>
      <p className={`font-mono text-xs uppercase tracking-[0.14em] ${dark ? 'text-brass' : 'text-brass-dark'}`}>{kicker}</p>
      <h2
        id={id}
        className={`mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-6xl ${dark ? 'text-cream' : 'text-evergreen-900'}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? 'text-cream/70' : 'text-ink-soft'}`}>{intro}</p>}
    </Reveal>
  );
}

/** Italic serif accent used inside display headings. */
export function Accent({ children, tone = 'light' }) {
  return (
    <em className={`font-serif font-normal italic tracking-normal ${tone === 'dark' ? 'text-brass-light' : 'text-brass-dark'}`}>{children}</em>
  );
}
