import { ArrowUpRight, Award, BadgeCheck, GraduationCap } from 'lucide-react';
import { achievements, certifications, education } from '../data/credentials.js';
import Reveal from './Reveal.jsx';
import { SubHeading } from './SectionHeading.jsx';
import { accent } from './accents.js';

function ProofLink({ href, label, a }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`mt-2 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition hover:shadow-card ${a.chip}`}
    >
      {label}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

function Column({ Icon, title, delay, a, children }) {
  return (
    <Reveal delay={delay} className="relative overflow-hidden rounded-[1.75rem] border border-line bg-paper p-6 shadow-card sm:p-7">
      <span className={`absolute inset-x-0 top-0 h-1 ${a.bg}`} aria-hidden="true" />
      <h3 className={`label flex items-center gap-2.5 font-medium ${a.text}`}>
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${a.solid} text-white`}>
          <Icon size={17} aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ul className="mt-4 space-y-5">{children}</ul>
    </Reveal>
  );
}

/** Education, certifications and achievements: things a visitor can verify. */
export default function Credentials() {
  const [edu, cert, ach] = [accent('sky'), accent('moss'), accent('brass')];
  return (
    <div className="mt-20">
      <SubHeading title="Credentials" intro="Education, certifications and achievements, each with a link you can check." />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
      <Column Icon={GraduationCap} title="Education" delay={0} a={edu}>
        {education.map((e) => (
          <li key={e.degree}>
            <p className="font-display text-lg font-semibold leading-snug text-night-900">{e.degree}</p>
            <p className="mt-1 text-sm text-ink-soft">{e.school}</p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              {e.period}
              {e.grade && <span className={`ml-1 rounded-full px-2 py-0.5 font-semibold text-white ${edu.solid}`}>{e.grade}</span>}
            </p>
          </li>
        ))}
      </Column>

      <Column Icon={BadgeCheck} title="Certifications" delay={0.05} a={cert}>
        {certifications.map((c) => (
          <li key={c.title}>
            <p className="font-display text-lg font-semibold leading-snug text-night-900">{c.title}</p>
            <p className="mt-1 text-sm text-ink-soft">
              {c.issuer}
              {c.date && <span className="font-mono text-xs text-ink-muted"> · {c.date}</span>}
            </p>
            <ProofLink href={c.link} label="View credential" a={cert} />
          </li>
        ))}
      </Column>

      <Column Icon={Award} title="Achievements" delay={0.1} a={ach}>
        {achievements.map((a) => (
          <li key={a.title}>
            <p className="font-display text-lg font-semibold leading-snug text-night-900">{a.title}</p>
            <p className="mt-1 text-sm text-ink-soft">{a.text}</p>
            <ProofLink href={a.link} label="View certificate" a={ach} />
          </li>
        ))}
      </Column>
      </div>
    </div>
  );
}
