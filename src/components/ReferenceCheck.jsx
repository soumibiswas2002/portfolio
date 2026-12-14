import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ClipboardCopy, FileSearch, Mail } from 'lucide-react';
import { referenceChecks } from '../data/trust.js';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { Glow } from './Backdrop.jsx';
import { rotate } from './accents.js';

const projectById = Object.fromEntries(projects.map((p) => [p.id, p]));

/** Plain-text version of the evidence file, for pasting into hiring notes. */
function toNotes(checks) {
  const lines = [`Q&A notes: ${profile.name}, ${profile.role}`, ''];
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
  const statusTimer = useRef(null);
  useEffect(() => () => clearTimeout(statusTimer.current), []);
  const chosen = referenceChecks.filter((c) => selected.includes(c.id));
  const proofCount = chosen.reduce((n, c) => n + c.proof.length, 0);

  const onCopy = async () => {
    const ok = await copyText(toNotes(chosen));
    setCopyStatus(ok ? 'Copied. Paste it into your hiring notes.' : 'Copy failed. Please select the text manually.');
    clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setCopyStatus(''), 4000);
  };

  return (
    // Sunset in the day cycle, just before the night of the contact section.
    <section id="check" aria-labelledby="check-title" className="bg-gradient-to-b from-brass-tint via-[#FCEADF] to-clay-tint">
      <div className="page-x py-20 lg:py-28">
        <SectionHeading
          section="check"
          kicker="Q&A"
          title={
            <>
              Questions you might <Accent color="sky">ask</Accent>
            </>
          }
          intro="Pick the questions that matter to you. Each answer comes with examples from real projects."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <fieldset>
              <legend className="label mb-4 flex items-center gap-2">
                What would you like to know?
                <span className="rounded-full bg-sky-dark px-2 py-0.5 text-white">{selected.length} picked</span>
              </legend>
              <ul className="grid gap-2.5">
                {referenceChecks.map((c, i) => {
                  const on = selected.includes(c.id);
                  const a = rotate(i);
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => onToggle(c.id)}
                        className={`group flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition ${
                          on ? 'border-night-900 bg-night-900 text-cream shadow-card' : 'border-line bg-cream text-ink hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-card'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-mono text-xs font-semibold transition ${on ? `${a.solid} text-white` : `${a.tint} ${a.text}`}`}
                        >
                          {on ? <Check size={16} strokeWidth={3} /> : String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block font-mono text-[0.625rem] uppercase tracking-[0.14em] ${on ? 'text-cream/55' : 'text-ink-muted'}`}>{c.short}</span>
                          <span className="mt-0.5 block text-[0.9375rem] font-medium leading-snug">{c.question}</span>
                        </span>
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

          {/* Answers panel */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] bg-night-900 text-cream shadow-lift lg:sticky lg:top-28">
              <span aria-hidden="true" className="spectrum absolute inset-x-0 top-0 h-1" />
              <Glow color="sky" className="-right-28 -top-28 h-80 w-80" />
              <div className="relative flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <p className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cream/80">
                  <FileSearch size={15} className="text-sky-light" aria-hidden="true" />
                  Answers · {profile.name}
                </p>
                <p className="font-mono text-[0.6875rem] text-cream/55" aria-live="polite">
                  {chosen.length} {chosen.length === 1 ? 'question' : 'questions'} · {proofCount} {proofCount === 1 ? 'example' : 'examples'}
                </p>
              </div>

              <div className="relative min-h-[22rem] px-6 py-6">
                {chosen.length === 0 ? (
                  <div className="grid h-full min-h-[18rem] place-items-center text-center">
                    <div className="max-w-xs">
                      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-dashed border-white/20 text-cream/60">
                        <FileSearch size={22} aria-hidden="true" />
                      </span>
                      <p className="mt-4 font-display text-xl font-semibold">Nothing picked yet.</p>
                      <p className="mt-2 text-sm text-cream/60">Choose a question on the left. Each answer comes with examples from a real project.</p>
                    </div>
                  </div>
                ) : (
                  <ol className="space-y-7">
                    <AnimatePresence initial={false}>
                      {chosen.map((c) => {
                        // Same number and colour as the question's button on the left.
                        const n = referenceChecks.indexOf(c);
                        return (
                        <motion.li
                          key={c.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className={`chip border-transparent ${rotate(n).soft} ${rotate(n).light}`}>
                            Q{String(n + 1).padStart(2, '0')} · {c.short}
                          </p>
                          <p className="mt-2.5 text-lg leading-snug text-cream">{c.answer}</p>
                          <ul className="mt-3 space-y-2">
                            {c.proof.map((p) => (
                              <li key={p.text} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-cream/70">
                                <Check size={14} className="relative top-0.5 shrink-0 text-moss-light" aria-hidden="true" />
                                <span className="min-w-0 flex-1">{p.text}</span>
                                {p.project && projectById[p.project] && (
                                  <button
                                    type="button"
                                    onClick={() => onOpenProject(p.project)}
                                    className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-sky-light underline decoration-sky-light/30 underline-offset-4 hover:decoration-sky-light"
                                  >
                                    {projectById[p.project].title}
                                    <ArrowRight size={13} aria-hidden="true" />
                                  </button>
                                )}
                              </li>
                            ))}
                          </ul>
                        </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ol>
                )}
              </div>

              {chosen.length > 0 && (
                <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
                  <p className="text-xs text-cream/60" aria-live="polite">
                    {copyStatus || 'Your picks also carry over to the contact form below.'}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={onCopy} className="btn-ghost-dark !py-2">
                      <ClipboardCopy size={15} aria-hidden="true" />
                      Copy as hiring notes
                    </button>
                    <a href="#contact" className="btn-light !py-2">
                      <Mail size={15} aria-hidden="true" />
                      Ask me directly
                    </a>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
