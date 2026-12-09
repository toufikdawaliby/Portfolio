import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Github,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { ProjectItem } from '../data/projects';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
  hasMultipleProjects: boolean;
}

export function ProjectModal({
  project,
  onClose,
  onPrevProject,
  onNextProject,
  hasMultipleProjects,
}: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % project.screenshots.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveImageIndex(
          (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, project.screenshots.length]);

  const activeShot = project.screenshots[activeImageIndex] ?? project.screenshots[0];
  const repoHref = project.githubUrl || PROFILE.github;
  const repoLabel = project.githubUrl ? 'View Repository' : 'GitHub Profile';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <header className="modal-header">
          <div>
            <span className="modal-category">{project.category}</span>
            <h2 id="modal-project-title" className="modal-title">
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="modal-scroll">
          {/* Interactive screenshot gallery */}
          <div className="gallery-block">
            <div className="gallery-stage">
              <img src={activeShot.src} alt={activeShot.alt} className="gallery-main-img" />

              {project.screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-nav gallery-prev"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setActiveImageIndex(
                        (prev) =>
                          (prev - 1 + project.screenshots.length) % project.screenshots.length
                      )
                    }
                  >
                    <ChevronLeft size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav gallery-next"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev + 1) % project.screenshots.length)
                    }
                  >
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="gallery-caption-row">
              <p className="gallery-caption">{activeShot.caption}</p>
              <span className="gallery-counter">
                {activeImageIndex + 1} / {project.screenshots.length}
              </span>
            </div>

            {project.screenshots.length > 1 && (
              <div className="gallery-thumbs" role="list" aria-label="Project screenshots">
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    role="listitem"
                    className={`gallery-thumb ${idx === activeImageIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                    aria-current={idx === activeImageIndex ? 'true' : undefined}
                  >
                    <img src={shot.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="modal-details-grid">
            <div className="modal-description-col">
              <h3>Overview</h3>
              <p className="modal-overview">{project.description}</p>

              <h3>Key Features</h3>
              <ul className="modal-features">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="modal-meta-col">
              <div className="modal-meta-card">
                <h3>Technologies</h3>
                <div className="modal-tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-meta-card">
                <h3>Links</h3>
                <div className="modal-links">
                  <a
                    href={repoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>{repoLabel}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
                {!project.githubUrl && (
                  <p className="modal-link-note">
                    Repository link points to Toufik’s GitHub profile; direct repo links can be
                    attached per project in <code>src/data/projects.ts</code>.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>

        {hasMultipleProjects && (
          <footer className="modal-footer">
            <button type="button" className="btn btn-ghost btn-sm" onClick={onPrevProject}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Previous Project</span>
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onNextProject}>
              <span>Next Project</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
