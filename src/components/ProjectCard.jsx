import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import ProjectPreview from './ProjectPreview.jsx';
import ProjectLinks from './ProjectLinks.jsx';
import { accentOf } from './accents.js';

export default function ProjectCard({ project, index, onOpen }) {
  const accent = accentOf(project);
  const flipped = index % 2 === 1;
  const titleId = `project-${project.id}-title`;

  return (
    <Reveal as="article" aria-labelledby={titleId} className="group relative grid items-center gap-8 border-t border-ink/15 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
      {/* Preview */}
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`relative lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}
      >
        <div className="overflow-hidden rounded-2xl border border-line shadow-card transition-shadow duration-300 group-hover:shadow-lift">
          <ProjectPreview project={project} />
        </div>
        <span className={`absolute -top-3 ${flipped ? 'right-4' : 'left-4'} rounded-full border border-line bg-ivory px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-widest text-ink-soft`}>
          build · {project.number}
        </span>
      </motion.div>

      {/* Copy */}
      <div className={`lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}>
        <div className="flex items-end gap-4">
          <span
            aria-hidden="true"
            className={`font-display text-7xl font-light leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_#1D2433] group-hover:[-webkit-text-stroke:1px_transparent] sm:text-8xl ${accent.groupHoverText}`}
          >
            {project.number}
          </span>
          <p className="label pb-2">
            <span className={accent.text}>{project.domain}</span>
            <br />
            {project.category}
          </p>
        </div>

        <h3 id={titleId} className="mt-6 font-display text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed text-ink-soft">{project.summary}</p>

        <dl className="mt-6 space-y-3 border-l-2 border-line pl-4 text-sm">
          <div>
            <dt className="label">Role</dt>
            <dd className="mt-0.5 text-ink">{project.role}</dd>
          </div>
          <div>
            <dt className="label">Contribution</dt>
            <dd className="mt-0.5 text-ink">{project.contribution}</dd>
          </div>
        </dl>

        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech} className="tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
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
