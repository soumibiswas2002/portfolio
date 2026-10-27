import { skillGroups } from '../data/skills.js';
import { projects } from '../data/projects.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

// Project numbers whose stack lists this skill, e.g. "React.js" → ['01', '02', '03'].
const usedIn = (skill) =>
  projects.filter((p) => p.stack.some((s) => s.toLowerCase() === skill.toLowerCase())).map((p) => p.number);

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-paper">
      <div className="page-x py-20 lg:py-28">
        <SectionHeading
          id="skills-title"
          kicker="03 · Toolkit"
          title={
            <>
              Tools I can be <Accent>relied on</Accent> for
            </>
          }
          intro="No percentage bars. Skills with a small number were used in that project above, so you can check them against the work."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal
              key={group.id}
              delay={gi * 0.05}
              className={`flex flex-col rounded-[1.5rem] border border-line p-6 transition-shadow hover:shadow-card ${
                gi === 0 ? 'bg-evergreen-900 text-cream lg:col-span-2' : 'bg-cream'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className={`font-display text-2xl font-bold tracking-tight ${gi === 0 ? 'text-cream' : 'text-evergreen-900'}`}>{group.label}</h3>
                <span className={`font-mono text-xs ${gi === 0 ? 'text-brass' : 'text-brass-dark'}`}>{String(gi + 1).padStart(2, '0')}</span>
              </div>
              <p className={`mt-1 text-sm ${gi === 0 ? 'text-cream/65' : 'text-ink-muted'}`}>{group.note}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const refs = usedIn(skill);
                  return (
                    <li
                      key={skill}
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm ${
                        gi === 0 ? 'bg-evergreen-800 text-cream' : 'border border-ink/10 bg-paper text-ink'
                      }`}
                    >
                      {skill}
                      {refs.length > 0 && (
                        <span className={`font-mono text-[0.625rem] ${gi === 0 ? 'text-brass-light' : 'text-brass-dark'}`}>
                          <span className="sr-only">used in projects </span>
                          {refs.join(' ')}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
