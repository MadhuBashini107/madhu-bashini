import ProjectCard from './ProjectCard';
import { projects } from '../data/resume-data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="projects-section" id="projects" ref={ref}>
      <div className="projects-section__header">
        <h2>FEATURED PROJECTS</h2>
      </div>

      <div className="projects-section__carousel">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
