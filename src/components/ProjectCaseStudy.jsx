import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import { Glow } from './Backdrop.jsx';
import { accentOf } from './accents.js';

const EASE = [0.22, 1, 0.36, 1];
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const block = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.15 + i * 0.06 } }),
};

function Block({ i, label, children, className = '' }) {
  return (
    <motion.section variants={block} initial="hidden" animate="show" custom={i} className={className}>
      <h3 className="label mb-3">{label}</h3>
      {children}
    </motion.section>
  );
}

/** Slide-in case-study panel (modal dialog) with focus trap and Escape-to-close. */
export default function ProjectCaseStudy({ project, onClose, onPrev, onNext }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const accent = accentOf(project);
  const titleId = `case-${project.id}-title`;

  // Remember what opened the dialog, lock page scroll, restore both on close.
  useEffect(() => {
    const opener = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  // Move focus into the panel whenever the shown project changes.
  useEffect(() => {
    closeRef.current?.focus();
    panelRef.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const nodes = panelRef.current.querySelectorAll(FOCUSABLE);
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-50" onKeyDown={onKeyDown}>
      <motion.div
        className="absolute inset-0 bg-night-950/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.55, ease: EASE }}
        className="absolute inset-y-0 right-0 w-full max-w-3xl overflow-y-auto overscroll-contain bg-cream shadow-2xl sm:rounded-l-[2rem]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-cream/90 px-5 py-3 backdrop-blur-md sm:px-10">
          <p className="flex min-w-0 items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-soft">
            <span className={`grid h-7 min-w-7 shrink-0 place-items-center rounded-lg px-1 text-[0.6875rem] font-semibold text-white ${accent.solid}`}>
              {project.number}
            </span>
            <span className="truncate">Case study · {project.domain}</span>
          </p>
          <div className="flex items-center gap-1">
            <button type="button" onClick={onPrev} aria-label="Previous project" className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-paper">
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={onNext} aria-label="Next project" className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-paper">
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="ml-2 grid h-9 w-9 place-items-center rounded-full bg-night-900 text-cream transition hover:bg-night-700"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.article key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="pb-16">
          <motion.header
            variants={block}
            initial="hidden"
            animate="show"
            custom={0}
            className="px-5 pb-8 pt-8 sm:px-10"
            style={{ background: `linear-gradient(180deg, ${accent.tintHex} 0%, transparent 100%)` }}
          >
            <p className={`chip ${accent.chip}`}>{project.category}</p>
            <h2 id={titleId} className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-night-900 sm:text-[3.25rem]">
              {project.title}
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{project.summary}</p>
          </motion.header>

          <div className="px-5 sm:px-10">
            <motion.div variants={block} initial="hidden" animate="show" custom={1} className="overflow-hidden rounded-2xl border border-line bg-paper shadow-lift">
              <ProjectPreview project={project} />
            </motion.div>

            <motion.div variants={block} initial="hidden" animate="show" custom={2} className="relative mt-8 overflow-hidden rounded-2xl bg-night-900 p-5 text-cream sm:p-6">
              <Glow color={project.accent} strength="60" className="-right-16 -top-16 h-56 w-56" />
              <p className={`relative font-mono text-[0.6875rem] uppercase tracking-[0.14em] ${accent.light}`}>Focus · {project.trustedWith}</p>
              <p className="relative mt-2 text-lg leading-relaxed text-cream/90">{project.stakes}</p>
            </motion.div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <Block i={3} label="01 · Problem">
                <p className="leading-relaxed">{project.problem}</p>
              </Block>
              <Block i={4} label="02 · Solution">
                <p className="leading-relaxed">{project.solution}</p>
              </Block>
            </div>

            <Block i={5} label="03 · Key features" className="mt-10">
              <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-xl border border-line bg-paper p-3 text-sm leading-relaxed">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white ${accent.solid}`}>
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Block>

            <Block i={6} label="04 · Architecture overview" className="mt-10">
              <ol className="dot-paper flex flex-wrap items-center gap-y-3 rounded-2xl border border-line p-4">
                {project.architecture.map((layer, i) => (
                  <li key={layer} className="flex items-center">
                    {i > 0 && (
                      <span aria-hidden="true" className="mx-2 flex items-center text-ink/30">
                        <span className="h-px w-5 bg-current" />
                        <ArrowRight size={12} className="-ml-1" />
                      </span>
                    )}
                    <span className="rounded-lg border border-ink/10 bg-paper px-3 py-1.5 text-sm shadow-sm">
                      <span className={`mr-1.5 font-mono text-[0.625rem] font-semibold ${accent.text}`}>{String(i + 1).padStart(2, '0')}</span>
                      {layer}
                    </span>
                  </li>
                ))}
              </ol>
            </Block>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <Block i={7} label="05 · My contribution">
                <p className="text-sm font-semibold text-ink-soft">{project.role}</p>
                <p className="mt-1 leading-relaxed">{project.contribution}</p>
              </Block>
              <Block i={8} label="06 · Technology stack">
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <li key={t} className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] ${accent.chip}`}>
                      {t}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            <ProjectLinks links={project.links} title={project.title} className="mt-10" />
          </div>
        </motion.article>
      </motion.div>
    </div>
  );
}
