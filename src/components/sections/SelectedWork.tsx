import type { RefObject } from 'react';
import { PROJECTS } from '../../data/projects';
import { SigilMark } from '../ui/SigilMark';

export const SelectedWork = ({ sectionRef }: { sectionRef?: RefObject<HTMLDivElement | null> }) => (
  <section id="projects" ref={sectionRef} className="portfolio-section relative z-20 py-20 sm:py-24 px-6 sm:px-12 max-w-7xl mx-auto">
    <h2 className="section-title metallic-text mb-10">Projetos.</h2>
    <div className="project-grid">
      {PROJECTS.map(project => (
        <article key={project.id} className="sigil-card project-card project-card-compact">
          <div className="project-card-heading"><h3>{project.name}</h3><SigilMark /></div>
          <p className="project-description">{project.description}</p>
          {project.githubUrl && <div className="project-card-footer"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${project.name} no GitHub`}>Ver no GitHub <span aria-hidden="true">↗</span></a></div>}
        </article>
      ))}
    </div>
  </section>
);
