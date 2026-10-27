import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Plus } from 'lucide-react';
import { experience } from '../data/experience.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

function Role({ job, index }) {
  const [open, setOpen] = useState(false);
  const current = job.end === 'Present';
  const detailsId = `${job.id}-details`;

  return (
    <Reveal as="li" delay={index * 0.08} className="relative grid gap-3 pb-14 pl-8 last:pb-0 md:grid-cols-12 md:gap-8 md:pl-0">
      {/* Timeline rail + node */}
      <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-2 w-px bg-line md:left-[calc(25%+3px)]" />
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 md:left-[25%] ${current ? 'border-burnt bg-burnt' : 'border-ink/40 bg-ivory'}`}
      />

      <div className="md:col-span-3 md:pr-6 md:text-right">
        <p className="font-mono text-xs text-ink">
          {job.start} — <span className={current ? 'text-burnt' : ''}>{job.end}</span>
        </p>
        <p className="label mt-1">Role {String(index + 1).padStart(2, '0')}</p>
      </div>

      <div className="md:col-span-8 md:col-start-5">
        <h3 className="font-display text-2xl font-normal leading-tight sm:text-3xl">{job.role}</h3>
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
              className="mt-4 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-ink transition hover:text-burnt"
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
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-burnt" aria-hidden="true" />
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
            projects →{' '}
            {job.projects.map((n) => (
              <span key={n} className="mr-1.5 text-burnt">
                {n}
              </span>
            ))}
          </p>
        )}
      </div>
    </Reveal>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="page-x py-20 lg:py-28">
      <SectionHeading
        id="experience-title"
        index="03"
        label="Experience"
        title={
          <>
            Where I&rsquo;ve <em className="italic">shipped</em> from
          </>
        }
      />
      <ol>
        {experience.map((job, i) => (
          <Role key={job.id} job={job} index={i} />
        ))}
      </ol>
    </section>
  );
}
