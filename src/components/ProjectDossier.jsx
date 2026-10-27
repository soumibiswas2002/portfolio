import { ArrowRight, KeyRound } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import { accentOf } from './accents.js';

/**
 * One project as a "dossier": a tabbed file card. On large, tall screens the
 * cards are sticky, so each new file slides over the last like a stack.
 */
export default function ProjectDossier({ project, index, onOpen }) {
  const accent = accentOf(project);
  const titleId = `project-${project.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      style={{ '--stack-top': `${5.5 + index * 1.4}rem` }}
      className="relative mb-8 overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-card [@media(min-width:1024px)_and_(min-height:760px)]:sticky [@media(min-width:1024px)_and_(min-height:760px)]:top-[var(--stack-top)] [@media(min-width:1024px)_and_(min-height:760px)]:shadow-stack"
    >
      {/* File tab */}
      <header className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 sm:px-8 ${accent.tint}`}>
        <p className="flex items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink">
          <span className={`grid h-6 w-6 place-items-center rounded-full ${accent.bg} text-evergreen-950`}>
            <KeyRound size={12} aria-hidden="true" />
          </span>
          File {project.number} · {project.domain}
        </p>
        <p className="text-sm text-ink">
          <span className="text-ink-muted">Trusted with </span>
          <strong className="font-semibold">{project.trustedWith}</strong>
        </p>
      </header>

      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-line">
            <ProjectPreview project={project} />
          </div>
        </div>

        <div className="flex flex-col lg:col-span-5">
          <p className="label">{project.category}</p>
          <h3 id={titleId} className="mt-2 font-display text-3xl font-bold leading-[1.05] tracking-[-0.025em] text-evergreen-900 sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-3 leading-relaxed text-ink-soft">{project.summary}</p>

          <blockquote className={`mt-5 border-l-2 ${accent.border} pl-4 font-serif text-lg italic leading-snug text-ink`}>
            {project.stakes}
          </blockquote>

          <p className="mt-5 text-sm">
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

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
            <button type="button" onClick={() => onOpen(project.id)} className="btn-primary group/btn" aria-haspopup="dialog">
              View Case Study
              <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </button>
            <ProjectLinks links={project.links} title={project.title} />
          </div>
        </div>
      </div>
    </article>
  );
}
