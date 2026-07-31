import { experience } from '../data/resume-data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Experience() {
  const [ref, isVisible] = useScrollReveal();
  const accents = ['yellow', 'teal', 'magenta', 'violet'];

  return (
    <section className="experience-section" id="experience" ref={ref}>
      <div className="experience-section__inner">
        <div className="section-title-block">
          <h2>EXPERIENCE</h2>
        </div>
        
        <div className="experience-grid">
          {experience.map((exp, i) => (
            <div key={i} className="experience-card">
              <div className={`experience-card__top experience-card__top--${accents[i % accents.length]}`}>
                <span className="experience-card__period">{exp.period}</span>
                <span className="experience-card__location">{exp.location}</span>
              </div>
              
              <div className="experience-card__main">
                <h3 className="experience-card__role">{exp.role}</h3>
                <div className="experience-card__company">{exp.company}</div>
                
                <ul className="experience-card__highlights">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="experience-card__highlight">{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
