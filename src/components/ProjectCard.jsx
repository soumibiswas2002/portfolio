import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import Reveal from './Reveal.jsx';
import { accentOf } from './accents.js';

/**
 * One featured project: the preview floats on a field of the project's colour,
 * the story sits beside it. Even-numbered cards mirror the layout on wide screens.
 */
export default function ProjectCard({ project, index, onOpen }) {
  const a = accentOf(project);
  const titleId = `project-${project.id}-title`;
  const flip = index % 2 === 1;

  return (
    <Reveal
      as="article"
      id={`project-${project.id}`}
      aria-labelledby={titleId}
      className="group/card grid overflow-hidden rounded-[2rem] border border-line bg-paper shadow-card transition-shadow duration-500 hover:shadow-lift lg:grid-cols-12"
    >
      {/* Visual: preview on a colour field */}
      <div
        className={`relative flex items-center p-5 sm:p-8 lg:col-span-7 lg:p-10 ${flip ? 'lg:order-2' : ''}`}
        style={{ background: `radial-gradient(120% 90% at ${flip ? '100%' : '0%'} 0%, ${a.hex}33 0%, transparent 60%), ${a.tintHex}` }}
      >
        <span
          aria-hidden="true"
          className={`absolute top-4 font-display text-[7rem] font-bold leading-none tracking-tighter opacity-[0.09] sm:text-[9rem] ${flip ? 'left-5' : 'right-5'} ${a.text}`}
        >
          {project.number}
        </span>
        {/* Mouse shortcut to the case study; keyboard users get the "View Case Study" button. */}
        <div
          onClick={() => onOpen(project.id)}
          className="relative w-full cursor-pointer overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-lift transition duration-500 group-hover/card:-translate-y-1 motion-reduce:transition-none"
        >
          <ProjectPreview project={project} />
        </div>
      </div>

      {/* Story */}
      <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`grid h-8 min-w-8 place-items-center rounded-lg px-1.5 font-mono text-xs font-semibold text-white ${a.solid}`}>{project.number}</span>
          <span className={`chip ${a.chip}`}>{project.category}</span>
          <span className="label">{project.domain}</span>
        </div>

        <h3 id={titleId} className="mt-5 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-night-900 sm:text-[2.5rem]">
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-ink-soft">{project.summary}</p>

        <div className={`mt-6 rounded-2xl border-l-4 ${a.border} bg-cream px-4 py-3.5`}>
          <p className={`label ${a.text}`}>Focus · {project.trustedWith}</p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink">{project.stakes}</p>
        </div>

        <p className="mt-5 text-sm leading-relaxed">
          <span className="label block">My part</span>
          <span className="mt-1 block text-ink">{project.contribution}</span>
        </p>

        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <button type="button" onClick={() => onOpen(project.id)} className="btn-primary group/btn" aria-haspopup="dialog">
            View Case Study
            <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
          </button>
          <ProjectLinks links={project.links} title={project.title} />
        </div>
      </div>
    </Reveal>
  );
}

/** Compact index of all projects; each entry jumps to its card. */
export function ProjectIndex({ projects }) {
  return (
    <Reveal as="nav" aria-label="Project index" className="mb-10">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {projects.map((p) => {
          const a = accentOf(p);
          return (
            <li key={p.id}>
              <a
                href={`#project-${p.id}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-3.5 transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-semibold ${a.text}`}>{p.number}</span>
                  <ArrowUpRight size={14} className="text-ink-muted transition group-hover:rotate-45 group-hover:text-ink" aria-hidden="true" />
                </span>
                <span className="mt-2 text-sm font-semibold leading-snug text-night-900">{p.title}</span>
                <span className="mt-auto block pt-3" aria-hidden="true">
                  <span className={`block h-1 w-8 rounded-full ${a.bg} transition-all duration-300 group-hover:w-full`} />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}
