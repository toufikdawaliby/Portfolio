import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import './Hero.css';

export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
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
            <img
              src={PROFILE.avatarUrl}
              alt={`Portrait of ${PROFILE.name}`}
              className="profile-image"
              width={420}
              height={420}
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
