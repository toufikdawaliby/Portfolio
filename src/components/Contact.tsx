import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import './Contact.css';

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">
              Reach out directly by email or connect via LinkedIn and GitHub.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="contact-card">
            <div className="contact-items-grid">
              <div className="contact-item">
                <span className="contact-item-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className="contact-item-body">
                  <span className="contact-item-label">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-item-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item is-link"
              >
                <span className="contact-item-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <div className="contact-item-body">
                  <span className="contact-item-label">LinkedIn</span>
                  <span className="contact-item-value">
                    linkedin.com/in/{PROFILE.linkedinHandle}
                  </span>
                </div>
                <ExternalLink size={15} className="contact-ext" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item is-link"
              >
                <span className="contact-item-icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <div className="contact-item-body">
                  <span className="contact-item-label">GitHub</span>
                  <span className="contact-item-value">github.com/{PROFILE.githubHandle}</span>
                </div>
                <ExternalLink size={15} className="contact-ext" aria-hidden="true" />
              </a>

              <div className="contact-item">
                <span className="contact-item-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div className="contact-item-body">
                  <span className="contact-item-label">Location</span>
                  <span className="contact-item-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-cv-row">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="btn btn-secondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Full CV (PDF)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
