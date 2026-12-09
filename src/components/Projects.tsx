import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import './Projects.css';

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleNavigateModal = (direction: -1 | 1) => {
    if (!activeProject) return;
    const currentIdx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + direction + PROJECTS.length) % PROJECTS.length;
    setActiveProject(PROJECTS[nextIdx]);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2 className="section-title">Featured Projects</h2>
          </div>
        </Reveal>

        <div className="projects-list">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delayMs={Math.min(index * 50, 200)}>
              <article className="project-row-card">
                <button
                  type="button"
                  className="project-media-trigger"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open project details and screenshots for ${project.title}`}
                >
                  <div className="project-media">
                    <div className="project-screenshot-frame">
                      <img
                        src={project.coverImage}
                        alt={`${project.title} preview screenshot`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </button>

                <div className="project-body">
                  <div className="project-meta-top">
                    <span className="project-category">{project.category}</span>
                  </div>

                  <h3 className="project-title">
                    <button
                      type="button"
                      className="project-title-button"
                      onClick={() => setActiveProject(project)}
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="project-summary">{project.summary}</p>

                  <ul className="project-features" aria-label={`${project.title} key features`}>
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-tech" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setActiveProject(project)}
                    >
                      <Eye size={15} aria-hidden="true" />
                      <span>View Details</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onPrevProject={() => handleNavigateModal(-1)}
          onNextProject={() => handleNavigateModal(1)}
          hasMultipleProjects={PROJECTS.length > 1}
        />
      )}
    </section>
  );
}
