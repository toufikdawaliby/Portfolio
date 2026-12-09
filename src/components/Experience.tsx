import { Briefcase, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">Experience &amp; Education</span>
            <h2 className="section-title">Technical Training &amp; Academic Background</h2>
            <p className="section-subtitle">
              Formal computer science education paired with intensive hands-on AI engineering and
              agentic automation training.
            </p>
          </div>
        </Reveal>

        <div className="timeline-grid">
          <Reveal delayMs={60}>
            <div className="timeline-column">
              <div className="timeline-col-head">
                <span className="timeline-col-icon" aria-hidden="true">
                  <Briefcase size={18} />
                </span>
                <h3>Experience &amp; AI Training</h3>
              </div>

              <ol className="timeline-list">
                {PROFILE.experience.map((item) => (
                  <li key={`${item.role}-${item.organization}`} className="timeline-card">
                    <div className="timeline-card-top">
                      <div>
                        <h4>{item.role}</h4>
                        <p className="timeline-org">{item.organization}</p>
                      </div>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <ul className="timeline-bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="timeline-column">
              <div className="timeline-col-head">
                <span className="timeline-col-icon" aria-hidden="true">
                  <GraduationCap size={18} />
                </span>
                <h3>Education</h3>
              </div>

              <ol className="timeline-list">
                {PROFILE.education.map((edu) => (
                  <li key={`${edu.degree}-${edu.period}`} className="timeline-card">
                    <div className="timeline-card-top">
                      <div>
                        <h4>{edu.degree}</h4>
                        <p className="timeline-org">{edu.institution}</p>
                      </div>
                      <span className="timeline-period">{edu.period}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
