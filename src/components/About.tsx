import { Globe, GraduationCap, Layers } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import './About.css';

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">About Me</span>
            <h2 className="section-title">Engineering practical AI systems from backend to interface</h2>
            <p className="section-subtitle">{PROFILE.shortIntro}</p>
          </div>
        </Reveal>

        <div className="about-layout">
          <Reveal className="about-narrative-card" delayMs={60}>
            <div className="about-paragraphs">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon" aria-hidden="true">
                  <GraduationCap size={18} />
                </span>
                <div>
                  <h3>Academic Foundation</h3>
                  <p>
                    Masters 1 &amp; Bachelor’s in Computer Science at Lebanese University (2022–2026),
                    following the Lebanese Baccalaureate in General Science.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <span className="highlight-icon" aria-hidden="true">
                  <Layers size={18} />
                </span>
                <div>
                  <h3>Systems Approach</h3>
                  <p>
                    Combining Python/FastAPI backends, DuckDB &amp; SQL data layers, n8n/Playwright
                    automation, and React interfaces into cohesive products.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <span className="highlight-icon" aria-hidden="true">
                  <Globe size={18} />
                </span>
                <div>
                  <h3>Languages &amp; Collaboration</h3>
                  <p>
                    Full professional proficiency in{' '}
                    {PROFILE.languages.map((lang) => lang.name).join(', ')}.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="skills-column" delayMs={120}>
            <div className="skills-card">
              <h3 className="skills-card-title">Technical Stack</h3>
              <div className="skills-groups">
                {PROFILE.skillGroups.map((group) => (
                  <div key={group.label} className="skill-group">
                    <h4 className="skill-group-label">{group.label}</h4>
                    <div className="skill-pills">
                      {group.items.map((skill) => (
                        <span key={skill} className="skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="soft-skills-block">
                <h4 className="skill-group-label">Core Strengths</h4>
                <div className="skill-pills">
                  {PROFILE.softSkills.map((item) => (
                    <span key={item} className="skill-pill is-muted">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
