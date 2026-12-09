import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import './About.css';

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
          </div>

          <div className="about-card">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
