import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Plus, ShieldCheck } from 'lucide-react';
import { experience } from '../data/experience.js';
import { referencesNote, testimonials } from '../data/trust.js';
import { careerSummary, formatMonths, monthsBetween } from '../lib/tenure.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

const SEGMENT_COLORS = ['bg-moss', 'bg-brass', 'bg-sky', 'bg-clay'];

/** Horizontal bar of the whole career, one segment per role, sized by real tenure. */
function TenureBar() {
  const career = careerSummary(experience);
  const span = career.endIndex - career.startIndex + 1;
  const pct = (months) => `${(months / span) * 100}%`;

  const firstYear = Math.floor(career.startIndex / 12);
  const lastYear = Math.floor(career.endIndex / 12);
  const years = [];
  for (let y = firstYear + 1; y <= lastYear; y += 1) years.push(y);

  return (
    <Reveal className="mb-16 rounded-[1.75rem] bg-evergreen-900 p-6 text-cream sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-brass">Time in industry · calculated live</p>
          <p className="mt-2 font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{formatMonths(career.total)}</p>
        </div>
        {career.continuous && (
          <p className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-3 py-1.5 text-sm text-cream/80">
            <ShieldCheck size={16} className="text-brass" aria-hidden="true" />
            Continuous since {career.since}, no gaps
          </p>
        )}
      </div>

      <div className="relative mt-8" aria-hidden="true">
        <div className="relative h-4 overflow-hidden rounded-full bg-evergreen-800">
          {career.sorted.map((role, i) => {
            const offset = career.toIndex(role.from) - career.startIndex;
            return (
              <motion.span
                key={role.id}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ left: pct(offset), width: pct(monthsBetween(role.from, role.to)) }}
                className={`absolute inset-y-0 origin-left border-r-2 border-evergreen-900 ${SEGMENT_COLORS[i % SEGMENT_COLORS.length]}`}
              />
            );
          })}
        </div>
        {years.map((y) => (
          <span
            key={y}
            style={{ left: pct(y * 12 - career.startIndex) }}
            className="absolute top-6 -translate-x-1/2 font-mono text-[0.625rem] text-cream/50"
          >
            {y}
          </span>
        ))}
      </div>

      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        {career.sorted.map((role, i) => (
          <li key={role.id} className="flex items-center gap-2.5">
            <span className={`h-2.5 w-2.5 rounded-full ${SEGMENT_COLORS[i % SEGMENT_COLORS.length]}`} aria-hidden="true" />
            <span className="font-semibold">{role.shortCompany}</span>
            <span className="text-cream/60">
              {formatMonths(monthsBetween(role.from, role.to))}
              {!role.to && ', ongoing'}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Role({ job, index }) {
  const [open, setOpen] = useState(false);
  const current = !job.to;
  const detailsId = `${job.id}-details`;

  return (
    <Reveal as="li" delay={index * 0.08} className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <p className="label">Role {String(index + 1).padStart(2, '0')}</p>
        <p className="mt-2 font-mono text-sm text-ink">
          {job.start} — <span className={current ? 'font-medium text-brass-dark' : ''}>{job.end}</span>
        </p>
        <p className="mt-1 text-sm text-ink-muted">{formatMonths(monthsBetween(job.from, job.to))}</p>
      </div>

      <div className="md:col-span-8">
        <h3 className="font-display text-2xl font-bold tracking-tight text-evergreen-900 sm:text-3xl">{job.role}</h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
          <span className="font-semibold text-ink">{job.company}</span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={13} aria-hidden="true" />
            {job.location}
          </span>
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{job.summary}</p>

        {job.details.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={detailsId}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-evergreen-700 transition hover:text-evergreen-900"
            >
              <Plus size={15} className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden="true" />
              {open ? 'Hide details' : 'Details'}
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.ul
                  id={detailsId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  {job.details.map((d) => (
                    <li key={d} className="mt-2 flex max-w-2xl gap-3 text-sm leading-relaxed text-ink-soft first:mt-3">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-brass" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </>
        )}

        {job.projects?.length > 0 && (
          <p className="mt-4 font-mono text-[0.6875rem] text-ink-muted">
            files →{' '}
            {job.projects.map((n) => (
              <span key={n} className="mr-1.5 text-brass-dark">
                {n}
              </span>
            ))}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <div className="mt-16 grid gap-4 md:grid-cols-2">
      {testimonials.map((t) => (
        <Reveal as="figure" key={t.name} className="rounded-[1.5rem] border border-line bg-paper p-6">
          <blockquote className="font-serif text-xl italic leading-snug text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-4 text-sm">
            <span className="font-semibold">{t.name}</span>
            <span className="text-ink-muted"> · {t.title}</span>
            {t.relation && <span className="mt-0.5 block text-ink-muted">{t.relation}</span>}
          </figcaption>
        </Reveal>
      ))}
    </div>
  );
}

export default function TrackRecord() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="page-x py-20 lg:py-28">
      <SectionHeading
        id="experience-title"
        kicker="04 · Track record"
        title={
          <>
            Loyalty you can <Accent>measure</Accent>
          </>
        }
        intro="Calculated from my actual start and end dates, not rounded up."
      />
      <TenureBar />
      <ol>
        {experience.map((job, i) => (
          <Role key={job.id} job={job} index={i} />
        ))}
      </ol>
      <Testimonials />
      {referencesNote && (
        <p className="mt-4 flex items-center gap-2 border-t border-line pt-6 text-sm text-ink-soft">
          <ShieldCheck size={16} className="text-moss-dark" aria-hidden="true" />
          {referencesNote}
        </p>
      )}
    </section>
  );
}
