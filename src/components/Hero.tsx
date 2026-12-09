import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Workflow,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import './Hero.css';

const PIPELINE_STAGES = [
  {
    id: 'ingest',
    label: '01 · Data & Web Ingestion',
    detail: 'Excel/DuckDB, Playwright scrapers, Receipt vision',
    icon: Database,
  },
  {
    id: 'reason',
    label: '02 · LLM & Agent Logic',
    detail: 'Structured SQL generation, Prompt-injection guards',
    icon: Bot,
  },
  {
    id: 'automate',
    label: '03 · Automated Execution',
    detail: 'FastAPI, n8n workflows, OAuth2 & Redis pipelines',
    icon: Workflow,
  },
];

export function Hero() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-meta-row">
            <span className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>Available for AI &amp; Software Roles</span>
            </span>
            <span className="hero-location">
              <MapPin size={14} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
          </div>

          <h1 className="hero-name">{PROFILE.name}</h1>
          <p className="hero-title">{PROFILE.title}</p>
          <p className="hero-description">{PROFILE.heroIntro}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </a>
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFileName}
              className="btn btn-ghost"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="hero-socials" aria-label="Developer profiles">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame">
            <div className="profile-image-wrap">
              <img
                src={PROFILE.avatarUrl}
                alt={`Portrait of ${PROFILE.name}`}
                className="profile-image"
                width={420}
                height={420}
                fetchPriority="high"
              />
            </div>

            <div className="pipeline-panel" aria-label="AI and automation architecture overview">
              <div className="pipeline-header">
                <span className="pipeline-caption">system.architecture</span>
                <span className="pipeline-stack">Python · FastAPI · React</span>
              </div>
              <div className="pipeline-steps">
                {PIPELINE_STAGES.map((stage, index) => {
                  const Icon = stage.icon;
                  const isActive = index === activeStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      className={`pipeline-step ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveStage(index)}
                      aria-pressed={isActive}
                    >
                      <span className="pipeline-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="pipeline-copy">
                        <span className="pipeline-label">{stage.label}</span>
                        <span className="pipeline-detail">{stage.detail}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
