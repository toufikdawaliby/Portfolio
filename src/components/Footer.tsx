import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-name">{PROFILE.name}</span>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <span className="footer-copy">
            {PROFILE.title} · {year}
          </span>
        </div>

        <div className="footer-right">
          <a
            href={`mailto:${PROFILE.email}`}
            className="footer-icon-link"
            aria-label="Send email"
          >
            <Mail size={16} aria-hidden="true" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="GitHub profile"
          >
            <Github size={16} aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon-link"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={16} aria-hidden="true" />
          </a>
          <a href="#hero" className="footer-top-link">
            <ArrowUp size={15} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
