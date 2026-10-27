import { projects } from '../data/projects.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import ProjectDossier from './ProjectDossier.jsx';

export default function WorkSection({ onOpenProject }) {
  return (
    <section id="work" aria-labelledby="work-title" className="page-x py-20 lg:py-28">
      <SectionHeading
        id="work-title"
        kicker="01 · The work"
        title={
          <>
            What teams <Accent>trusted</Accent> me with
          </>
        }
        intro="Trust isn't something I can claim on a website. It's what people hand you. These are four systems I was handed, why they mattered, and what I did with them."
      />
      <div>
        {projects.map((project, i) => (
          <ProjectDossier key={project.id} project={project} index={i} onOpen={onOpenProject} />
        ))}
      </div>
    </section>
  );
}
