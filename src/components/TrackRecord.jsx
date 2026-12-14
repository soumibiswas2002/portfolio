import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Plus, ShieldCheck } from 'lucide-react';
import { experience } from '../data/experience.js';
import { referencesNote, testimonials } from '../data/trust.js';
import { careerSummary, formatMonths, monthsBetween } from '../lib/tenure.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Credentials from './Credentials.jsx';
import LiveDot from './LiveDot.jsx';
import { accent } from './accents.js';

// One colour per role, oldest first. The same colour marks the role's bar segment and its card.
const ROLE_COLORS = ['moss', 'sky', 'teal', 'clay', 'brass'];
const career = careerSummary(experience);
const roleColor = (id) => {
  const i = career.sorted.findIndex((r) => r.id === id);
  return accent(ROLE_COLORS[i % ROLE_COLORS.length]);
};

/** Horizontal bar of the whole career, one segment per role, sized by real tenure. */
function TenureBar() {
  const span = career.endIndex - career.startIndex + 1;
  const pct = (months) => `${(months / span) * 100}%`;

  const firstYear = Math.floor(career.startIndex / 12);
  const lastYear = Math.floor(career.endIndex / 12);
  const years = [];
  for (let y = firstYear + 1; y <= lastYear; y += 1) years.push(y);

  return (
    <Reveal className="relative mb-14 overflow-hidden rounded-[2rem] border border-line bg-paper p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Time in industry · calculated live</p>
          <p className="mt-2 font-display text-5xl font-semibold tracking-[-0.04em] text-night-900 sm:text-6xl">{formatMonths(career.total)}</p>
        </div>
        {career.continuous && (
          <p className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${accent('moss').chip}`}>
            <ShieldCheck size={16} aria-hidden="true" />
            Continuous since {career.since}, no gaps
          </p>
        )}
      </div>

      <div className="relative mt-8" aria-hidden="true">
        <div className="relative h-5 overflow-hidden rounded-full bg-cream ring-1 ring-inset ring-line">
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
                className={`absolute inset-y-0 origin-left border-r-2 border-paper ${roleColor(role.id).bg}`}
              />
            );
          })}
        </div>
        {years.map((y) => (
          <span key={y} style={{ left: pct(y * 12 - career.startIndex) }} className="absolute top-7 -translate-x-1/2 font-mono text-[0.625rem] text-ink-muted">
            {y}
          </span>
        ))}
      </div>

      <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        {career.sorted.map((role) => (
          <li key={role.id} className="flex items-center gap-2.5">
            <span className={`h-2.5 w-2.5 rounded-full ${roleColor(role.id).bg}`} aria-hidden="true" />
            <span className="font-semibold text-night-900">{role.shortCompany}</span>
            <span className="text-ink-muted">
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
  const a = roleColor(job.id);

  return (
    <Reveal as="li" delay={index * 0.08} className="relative pb-6 pl-10 last:pb-0 sm:pl-14">
      {/* Timeline node */}
      <span aria-hidden="true" className={`absolute left-0 top-7 grid h-[1.6rem] w-[1.6rem] place-items-center rounded-full ring-4 ring-cream sm:left-[0.2rem] ${a.bg}`}>
        <span className="h-2 w-2 rounded-full bg-paper" />
      </span>

      <div className="grid gap-5 rounded-[1.75rem] border border-line bg-paper p-6 shadow-card sm:p-8 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="flex flex-wrap items-center gap-2">
            <p className={`chip ${a.chip}`}>
              Role {String(experience.length - index).padStart(2, '0')}
            </p>
            {current && (
              <p className="inline-flex items-center gap-1.5 rounded-full bg-moss-tint px-2.5 py-1 text-[0.6875rem] font-semibold text-moss-dark">
                <LiveDot />
                Current
              </p>
            )}
          </div>
          <p className="mt-4 font-mono text-sm text-ink">
            {job.start} — <span className={current ? 'font-medium text-moss-dark' : ''}>{job.end}</span>
          </p>
          <p className={`mt-1 text-sm font-semibold ${a.text}`}>{formatMonths(monthsBetween(job.from, job.to))}</p>
        </div>

        <div className="md:col-span-8">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-night-900 sm:text-[1.75rem]">{job.role}</h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-soft">
            <span className="font-semibold text-ink">{job.company}</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={13} aria-hidden="true" />
              {job.location}
            </span>
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">{job.summary}</p>

          {job.details.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls={detailsId}
                className={`mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition hover:shadow-card ${a.chip}`}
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
                      <li key={d} className="mt-2 flex gap-3 text-sm leading-relaxed text-ink-soft first:mt-4">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${a.bg}`} aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </>
          )}

          {job.projects?.length > 0 && (
            <p className="mt-5 flex flex-wrap items-center gap-1.5 font-mono text-[0.6875rem] text-ink-muted">
              Projects
              {job.projects.map((n) => (
                <span key={n} className={`rounded-md px-1.5 py-0.5 font-semibold ${a.tint} ${a.text}`}>
                  {n}
                </span>
              ))}
            </p>
          )}
        </div>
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
        section="experience"
        kicker="Track record"
        title={
          <>
            Experience &amp; <Accent color="teal">growth</Accent>
          </>
        }
        intro="From intern to Software Development Engineer, calculated from actual start and end dates."
      />
      <TenureBar />
      <div className="relative">
        {/* Timeline spine */}
        <span aria-hidden="true" className="absolute bottom-6 left-[0.75rem] top-6 w-0.5 rounded-full bg-gradient-to-b from-teal via-sky to-moss sm:left-[0.95rem]" />
        <ol className="relative">
          {experience.map((job, i) => (
            <Role key={job.id} job={job} index={i} />
          ))}
        </ol>
      </div>
      <Credentials />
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
