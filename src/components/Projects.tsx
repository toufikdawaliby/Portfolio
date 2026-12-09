import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, Github, Images } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';
import './Projects.css';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((project) => project.category)));
    return ['All', ...unique];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const project of PROJECTS) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const handleNavigateModal = (direction: -1 | 1) => {
    if (!activeProject) return;
    const pool = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
    const currentIdx = pool.findIndex((p) => p.id === activeProject.id);
    if (currentIdx === -1) return;
    const nextIdx = (currentIdx + direction + pool.length) % pool.length;
    setActiveProject(pool[nextIdx]);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <Reveal>
          <div className="projects-top">
            <div className="section-header projects-header">
              <span className="section-kicker">Featured Projects</span>
              <h2 className="section-title">Selected AI, Automation &amp; Full-Stack Systems</h2>
              <p className="section-subtitle">
                Production-minded software built to solve real workflow problems—from private
                spreadsheet intelligence to automated scraping, scheduling, and customer support.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`filter-pill ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="filter-count">{categoryCounts[category] ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const visibleTech = project.technologies.slice(0, 6);
            const remainingTech = project.technologies.length - visibleTech.length;
            const repoHref = project.githubUrl || PROFILE.github;
            const repoLabel = project.githubUrl ? 'Repository' : 'GitHub';

            return (
              <Reveal key={project.id} delayMs={Math.min(index * 60, 240)}>
                <article className="project-card">
                  <button
                    type="button"
                    className="project-media-trigger"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Open project details and screenshots for ${project.title}`}
                  >
                    <div className="project-media">
                      <img
                        src={project.coverImage}
                        alt={`${project.title} preview screenshot`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="project-category-badge">{project.category}</span>
                      <span className="project-screens-badge">
                        <Images size={13} aria-hidden="true" />
                        <span>{project.screenshots.length} screens</span>
                      </span>
                    </div>
                  </button>

                  <div className="project-body">
                    <div className="project-title-row">
                      <h3 className="project-title">
                        <button
                          type="button"
                          className="project-title-button"
                          onClick={() => setActiveProject(project)}
                        >
                          {project.title}
                        </button>
                      </h3>
                    </div>

                    <p className="project-summary">{project.summary}</p>

                    <ul className="project-features" aria-label={`${project.title} key features`}>
                      {project.features.slice(0, 3).map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="project-tech" aria-label="Technologies used">
                      {visibleTech.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                      {remainingTech > 0 && (
                        <span className="tech-tag is-extra">+{remainingTech} more</span>
                      )}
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

                      <a
                        href={repoHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                        title={
                          project.githubUrl
                            ? `Open ${project.title} GitHub repository`
                            : 'Open Toufik Dawaliby GitHub profile'
                        }
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>{repoLabel}</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-sm"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onPrevProject={() => handleNavigateModal(-1)}
          onNextProject={() => handleNavigateModal(1)}
          hasMultipleProjects={(filteredProjects.length || PROJECTS.length) > 1}
        />
      )}
    </section>
  );
}
