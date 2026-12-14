import { projects } from '../data/projects.js';
import SectionHeading, { Accent } from './SectionHeading.jsx';
import ProjectCard, { ProjectIndex } from './ProjectCard.jsx';

export default function WorkSection({ onOpenProject }) {
  return (
    <section id="work" aria-labelledby="work-title" className="page-x py-20 lg:py-28">
      <SectionHeading
        section="work"
        kicker="The work"
        title={
          <>
            Featured <Accent>projects</Accent>
          </>
        }
        intro="Six products across IoT, enterprise, EdTech and mobile: the problem, what I built and the stack behind it."
      />
      <ProjectIndex projects={projects} />
      <div className="space-y-8 lg:space-y-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onOpen={onOpenProject} />
        ))}
      </div>
    </section>
  );
}
