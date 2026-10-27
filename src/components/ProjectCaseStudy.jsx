import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import ProjectLinks from './ProjectLinks.jsx';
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
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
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
        className="absolute inset-y-0 right-0 w-full max-w-3xl overflow-y-auto overscroll-contain bg-ivory shadow-2xl"
      >
        {/* Sticky header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-ivory/95 px-5 py-3 backdrop-blur sm:px-10">
          <p className="label truncate">
            <span className={accent.text}>Case study {project.number}</span> / {project.domain}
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
              className="ml-2 grid h-9 w-9 place-items-center rounded-full bg-ink text-paper transition hover:bg-burnt"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <motion.article key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="px-5 pb-16 pt-8 sm:px-10">
          <motion.header variants={block} initial="hidden" animate="show" custom={0}>
            <div className="flex items-baseline gap-4">
              <span className={`font-display text-6xl font-light leading-none ${accent.text}`}>{project.number}</span>
              <span className="label">{project.category}</span>
            </div>
            <h2 id={titleId} className="mt-4 font-display text-4xl font-light leading-tight tracking-tight sm:text-5xl">
              {project.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{project.summary}</p>
          </motion.header>

          <motion.div variants={block} initial="hidden" animate="show" custom={1} className="mt-8 overflow-hidden rounded-2xl border border-line shadow-card">
            <ProjectPreview project={project} />
          </motion.div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <Block i={2} label="01 · Problem">
              <p className="leading-relaxed">{project.problem}</p>
            </Block>
            <Block i={3} label="02 · Solution">
              <p className="leading-relaxed">{project.solution}</p>
            </Block>
          </div>

          <Block i={4} label="03 · Key features" className="mt-10">
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm leading-relaxed">
                  <Check size={15} className={`mt-1 shrink-0 ${accent.text}`} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Block>

          <Block i={5} label="04 · Architecture overview" className="mt-10">
            <ol className="grid-paper flex flex-wrap items-center gap-y-3 rounded-xl border border-line p-4">
              {project.architecture.map((layer, i) => (
                <li key={layer} className="flex items-center">
                  {i > 0 && (
                    <span aria-hidden="true" className="mx-2 flex items-center text-ink/30">
                      <span className="h-px w-5 bg-current" />
                      <ArrowRight size={12} className="-ml-1" />
                    </span>
                  )}
                  <span className="rounded-lg border border-ink/15 bg-paper px-3 py-1.5 text-sm">
                    <span className="mr-1.5 font-mono text-[0.625rem] text-burnt">{String(i + 1).padStart(2, '0')}</span>
                    {layer}
                  </span>
                </li>
              ))}
            </ol>
          </Block>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <Block i={6} label="05 · My contribution">
              <p className="text-sm text-ink-muted">{project.role}</p>
              <p className="mt-1 leading-relaxed">{project.contribution}</p>
            </Block>
            <Block i={7} label="06 · Technology stack">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <ProjectLinks links={project.links} title={project.title} className="mt-10" />
        </motion.article>
      </motion.div>
    </div>
  );
}
