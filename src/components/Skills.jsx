import { Atom, Code2, Database, LayoutTemplate, Radio, Wrench } from 'lucide-react';
import { skillGroups } from '../data/skills.js';
import { projects } from '../data/projects.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import Backdrop, { Glow } from './Backdrop.jsx';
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
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden bg-night-900 text-cream">
      <Backdrop focus="80% 0%">
        <Glow color="teal" className="-right-40 -top-40 h-[32rem] w-[32rem]" />
      </Backdrop>
      <div className="page-x relative py-20 lg:py-28">
        <SectionHeading
          section="skills"
          kicker="Toolkit"
          tone="dark"
          title={
            <>
              Skills &amp;{' '}
              <Accent color="teal" tone="dark">
                tools
              </Accent>
            </>
          }
          intro="No percentage bars. Skills with a small number were used in that project above, so you can check them against the work."
        />

        <Reveal className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs text-cream/55">
            {total} skills · {skillGroups.length} groups
          </span>
          {skillGroups.map((g) => {
            const a = accent(g.color);
            return (
              <span key={g.id} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-cream/85">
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
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-night-800/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-7 ${SPANS[group.id] || ''}`}
              >
                <Glow color={group.color} className="-left-24 -top-24 h-72 w-72 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl ${a.soft} ${a.light} ring-1 ring-inset ring-white/10 transition-transform duration-300 group-hover:rotate-[-6deg]`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-cream/50">
                    {String(gi + 1).padStart(2, '0')} · {group.items.length} skills
                  </span>
                </div>
                <h3 className="relative mt-5 font-display text-2xl font-semibold tracking-tight">{group.label}</h3>
                <p className="relative mt-1 text-sm text-cream/60">{group.note}</p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const refs = usedIn(skill);
                    return (
                      <li key={skill} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-sm text-cream/90">
                        {skill}
                        {refs.length > 0 && (
                          <span className={`rounded-full px-1.5 font-mono text-[0.625rem] font-semibold ${a.soft} ${a.light}`}>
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
