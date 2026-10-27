import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ClipboardCopy, FileSearch, Mail } from 'lucide-react';
import { referenceChecks } from '../data/trust.js';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';
import { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));

/** Plain-text version of the evidence file, for pasting into hiring notes. */
function toNotes(checks) {
  const lines = [`Reference check: ${profile.name}, ${profile.role}`, ''];
  checks.forEach((c) => {
    lines.push(`Q: ${c.question}`, `A: ${c.answer}`);
    c.proof.forEach((p) => lines.push(`  - ${p.text}${p.project ? ` (${projectById[p.project]?.title})` : ''}`));
    lines.push('');
  });
  lines.push(`Contact: ${profile.email}`);
  return lines.join('\n');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers / contexts without the async clipboard API.
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

export default function ReferenceCheck({ selected, onToggle, onClear, onOpenProject }) {
  const [copyStatus, setCopyStatus] = useState('');
  const chosen = referenceChecks.filter((c) => selected.includes(c.id));
  const proofCount = chosen.reduce((n, c) => n + c.proof.length, 0);

  const onCopy = async () => {
    const ok = await copyText(toNotes(chosen));
    setCopyStatus(ok ? 'Copied. Paste it into your hiring notes.' : 'Copy failed. Please select the text manually.');
    setTimeout(() => setCopyStatus(''), 4000);
  };

  return (
    <section id="check" aria-labelledby="check-title" className="bg-mist">
      <div className="page-x grid gap-12 py-20 lg:grid-cols-12 lg:gap-14 lg:py-28">
        <Reveal className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-brass-dark">02 · Try it</p>
          <h2 id="check-title" className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-evergreen-900 sm:text-5xl">
            Run a reference check <Accent>on me</Accent>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Don&rsquo;t take my word for it. Pick what you&rsquo;d need to trust a new engineer with, and I&rsquo;ll answer with evidence from the work.
          </p>

          <fieldset className="mt-8">
            <legend className="label mb-3">
              What would you need to trust me with? <span className="text-ink">({selected.length} picked)</span>
            </legend>
            <ul className="flex flex-col gap-2">
              {referenceChecks.map((c) => {
                const on = selected.includes(c.id);
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => onToggle(c.id)}
                      className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[0.9375rem] transition ${
                        on ? 'border-evergreen-900 bg-evergreen-900 text-cream' : 'border-ink/15 bg-paper text-ink hover:border-evergreen-700'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${on ? 'border-brass bg-brass text-evergreen-950' : 'border-ink/30'}`}
                      >
                        {on && <Check size={13} strokeWidth={3} />}
                      </span>
                      {c.question}
                    </button>
                  </li>
                );
              })}
            </ul>
            {selected.length > 0 && (
              <button type="button" onClick={onClear} className="mt-3 text-sm font-semibold text-ink-soft underline decoration-ink/20 underline-offset-4 hover:text-ink">
                Clear all
              </button>
            )}
          </fieldset>
        </Reveal>

        {/* Evidence file */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative rounded-[1.75rem] border border-line bg-paper shadow-lift lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
              <p className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink">
                <FileSearch size={15} aria-hidden="true" />
                Evidence file · {profile.name}
              </p>
              <p className="font-mono text-[0.6875rem] text-ink-muted" aria-live="polite">
                {chosen.length} {chosen.length === 1 ? 'question' : 'questions'} · {proofCount} {proofCount === 1 ? 'proof' : 'proofs'}
              </p>
            </div>

            <AnimatePresence>
              {chosen.length > 0 && (
                <motion.span
                  key={chosen.length}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 1.6, rotate: -14 }}
                  animate={{ opacity: 1, scale: 1, rotate: -8 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                  className="pointer-events-none absolute right-5 top-16 z-10 rounded-md border-2 border-clay/70 px-2.5 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-clay-dark"
                >
                  Evidence attached
                </motion.span>
              )}
            </AnimatePresence>

            <div className="min-h-[22rem] px-6 py-6">
              {chosen.length === 0 ? (
                <div className="grid h-full min-h-[18rem] place-items-center text-center">
                  <div className="max-w-xs">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-dashed border-ink/25 text-ink-muted">
                      <FileSearch size={22} aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-display text-xl font-bold text-evergreen-900">The file is empty, for now.</p>
                    <p className="mt-2 text-sm text-ink-muted">Pick a question on the left. Each answer comes with proof from a real project.</p>
                  </div>
                </div>
              ) : (
                <ol className="space-y-7">
                  <AnimatePresence initial={false}>
                    {chosen.map((c, i) => (
                      <motion.li
                        key={c.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-brass-dark">
                          Q{String(i + 1).padStart(2, '0')} · {c.short}
                        </p>
                        <p className="mt-1.5 font-serif text-xl italic leading-snug text-ink">&ldquo;{c.answer}&rdquo;</p>
                        <ul className="mt-3 space-y-2">
                          {c.proof.map((p) => (
                            <li key={p.text} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink-soft">
                              <Check size={14} className="relative top-0.5 shrink-0 text-moss-dark" aria-hidden="true" />
                              <span className="min-w-0 flex-1">{p.text}</span>
                              {p.project && projectById[p.project] && (
                                <button
                                  type="button"
                                  onClick={() => onOpenProject(p.project)}
                                  className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-evergreen-700 underline decoration-evergreen-700/30 underline-offset-4 hover:decoration-evergreen-700"
                                >
                                  {projectById[p.project].title}
                                  <ArrowRight size={13} aria-hidden="true" />
                                </button>
                              )}
                            </li>
                          ))}
                        </ul>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ol>
              )}
            </div>

            {chosen.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4">
                <p className="text-xs text-ink-muted" aria-live="polite">
                  {copyStatus || 'Your picks also carry over to the contact form below.'}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={onCopy} className="btn-ghost !py-2">
                    <ClipboardCopy size={15} aria-hidden="true" />
                    Copy as hiring notes
                  </button>
                  <a href="#contact" className="btn-primary !py-2">
                    <Mail size={15} aria-hidden="true" />
                    Ask me directly
                  </a>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
