import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects.js';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import ProjectCaseStudy from './ProjectCaseStudy.jsx';

export default function ProjectGallery() {
  const [openId, setOpenId] = useState(null);
  const openIndex = projects.findIndex((p) => p.id === openId);
  const step = (delta) => setOpenId(projects[(openIndex + delta + projects.length) % projects.length].id);

  return (
    <section id="work" aria-labelledby="work-title" className="page-x py-20 lg:py-28">
      <SectionHeading
        id="work-title"
        index="01"
        label="Selected work"
        title={
          <>
            Systems I&rsquo;ve helped <em className="italic">build</em>
          </>
        }
        aside="Four products across EdTech, industrial IoT, enterprise software and mobile. Open any of them for the case study."
      />

      <div>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onOpen={setOpenId} />
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== -1 && (
          <ProjectCaseStudy
            key="case-study"
            project={projects[openIndex]}
            onClose={() => setOpenId(null)}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
