import { education } from '../data/resume-data.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="education-section" id="education" ref={ref}>
      <div className="education-section__inner">
        <div className="section-title-block">
          <h2>EDUCATION</h2>
        </div>
        
        <div className="education-card">
          <div className="education-card__top">
            <span className="education-card__period">{education.period}</span>
            <span className="education-card__location">{education.location}</span>
          </div>
          
          <div className="education-card__main">
            <h3 className="education-card__degree">{education.degree}</h3>
            <div className="education-card__institution">{education.institution}</div>
            <div className="education-card__cgpa-badge">CGPA: {education.cgpa}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
