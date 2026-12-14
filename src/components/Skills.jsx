import { Atom, Code2, Database, LayoutTemplate, Radio, Wrench } from 'lucide-react';
import { skillGroups } from '../data/skills.js';
import { projects } from '../data/projects.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { Glow } from './Backdrop.jsx';
import { accent } from './accents.js';

const ICONS = { frontend: LayoutTemplate, react: Atom, realtime: Radio, backend: Database, core: Code2, tools: Wrench };
// Bento layout: the first group is wide, the last spans the full row.
const SPANS = { frontend: 'md:col-span-2', tools: 'md:col-span-2 lg:col-span-3' };

// Project numbers whose stack lists this skill, e.g. "React.js" → ['01', '02', '03'].
const usedIn = (skill) =>
  projects.filter((p) => p.stack.some((s) => s.toLowerCase() === skill.toLowerCase())).map((p) => p.number);

export default function Skills() {
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    // Midday in the site's day cycle: open sky over warm paper.
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden bg-gradient-to-b from-sky-tint via-[#EEF3F7] to-cream text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Glow color="brass" strength="55" className="-right-24 -top-24 h-[26rem] w-[26rem]" />
        <span className="absolute right-16 top-16 hidden h-20 w-20 rounded-full bg-brass-light/80 shadow-[0_0_60px_20px_rgba(242,201,96,.35)] md:block" />
      </div>
      <div className="page-x relative py-20 lg:py-28">
        <SectionHeading
          section="skills"
          kicker="Toolkit"
          title={
            <>
              Skills &amp;{' '}
              <Accent color="teal">
                tools
              </Accent>
            </>
          }
          intro="No percentage bars. Skills with a small number were used in that project above, so you can check them against the work."
        />

        <Reveal className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs text-ink-muted">
            {total} skills · {skillGroups.length} groups
          </span>
          {skillGroups.map((g) => {
            const a = accent(g.color);
            return (
              <span key={g.id} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft">
                <span className={`h-1.5 w-1.5 rounded-full ${a.bg}`} aria-hidden="true" />
                {g.label}
              </span>
            );
          })}
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const a = accent(group.color);
            const Icon = ICONS[group.id] || Code2;
            return (
              <Reveal
                key={group.id}
                delay={gi * 0.05}
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-paper/90 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7 ${SPANS[group.id] || ''}`}
              >
                <Glow color={group.color} strength="22" className="-left-24 -top-24 h-72 w-72 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${a.tint} ${a.text} ring-1 ring-inset ring-ink/5 transition-transform duration-300 group-hover:rotate-[-6deg]`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {String(gi + 1).padStart(2, '0')} · {group.items.length} skills
                  </span>
                </div>
                <h3 className="relative mt-5 font-display text-2xl font-semibold tracking-tight text-night-900">{group.label}</h3>
                <p className="relative mt-1 text-sm text-ink-muted">{group.note}</p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const refs = usedIn(skill);
                    return (
                      <li key={skill} className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3.5 py-1.5 text-sm text-ink">
                        {skill}
                        {refs.length > 0 && (
                          <span className={`rounded-full px-1.5 font-mono text-[0.625rem] font-semibold ${a.tint} ${a.text}`}>
                            <span className="sr-only">used in projects </span>
                            {refs.join(' ')}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
