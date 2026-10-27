import { skillGroups } from '../data/skills.js';
import { projects } from '../data/projects.js';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';

// Project numbers whose stack lists this skill, e.g. "React.js" → ['01', '02', '03'].
const usedIn = (skill) =>
  projects.filter((p) => p.stack.some((s) => s.toLowerCase() === skill.toLowerCase())).map((p) => p.number);

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line bg-paper">
      <div className="page-x py-20 lg:py-28">
        <SectionHeading
          id="skills-title"
          index="02"
          label="Engineering toolkit"
          title={
            <>
              Tools on the <em className="italic">workbench</em>
            </>
          }
          aside="Grouped by where they show up in my work. Small numbers mark the projects above that used them."
        />

        <div className="divide-y divide-line border-y border-line">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 0.05} className="grid gap-4 py-7 md:grid-cols-12 md:gap-8">
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span className="font-mono text-xs text-burnt">S.{String(gi + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-2xl font-normal leading-tight">{group.label}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{group.note}</p>
                </div>
              </div>
              <ul className="flex flex-wrap content-start gap-2 md:col-span-8">
                {group.items.map((skill) => {
                  const refs = usedIn(skill);
                  return (
                    <li
                      key={skill}
                      className="group/skill inline-flex items-center gap-2 rounded-full border border-ink/15 bg-ivory px-3.5 py-1.5 text-sm transition hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      {skill}
                      {refs.length > 0 && (
                        <span className="font-mono text-[0.625rem] text-burnt transition group-hover/skill:text-burnt-tint">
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
