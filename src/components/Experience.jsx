import { experience } from '../data/resume-data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Experience() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="experience-section" id="experience" ref={ref}>
      <div className="experience-section__inner">
        <div className="section-title-block">
          <h2>EXPERIENCE<br/>LOG</h2>
        </div>
        
        <div className="experience-tickets">
          {experience.map((exp, i) => (
            <div key={i} className="exp-ticket">
              <div className="exp-ticket__left">
                <span className="exp-ticket__year">{exp.period.split('—')[0].trim()}</span>
                <span className="exp-ticket__year-end">{exp.period.split('—')[1]?.trim() || 'PRESENT'}</span>
              </div>
              <div className="exp-ticket__divider"></div>
              <div className="exp-ticket__main">
                <h3 className="exp-ticket__role">{exp.role}</h3>
                <p className="exp-ticket__company">@{exp.company} [{exp.location}]</p>
                <div className="exp-ticket__highlights">
                  {exp.highlights.map((h, j) => (
                    <p key={j} className="exp-ticket__highlight">{h}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
