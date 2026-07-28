import { objective, education } from '../data/resume-data.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="about-section" id="about" ref={ref}>
      <div className="about-section__inner">
        <div className="about-id-card">
          <div className="about-id-card__header">
            <h3>IDENTIFICATION</h3>
          </div>
          <div className="about-id-card__body">
            <div className="about-id-card__photo">
               <span className="photo-placeholder">MBS</span>
            </div>
            <div className="about-id-card__info">
              <p className="about-id-card__label">OBJECTIVE</p>
              <p className="about-id-card__value">{objective}</p>
              
              <div className="about-id-card__grid">
                <div>
                  <p className="about-id-card__label">EDUCATION</p>
                  <p className="about-id-card__value">{education.degree}</p>
                </div>
                <div>
                  <p className="about-id-card__label">INSTITUTION</p>
                  <p className="about-id-card__value">{education.institution}</p>
                </div>
                <div>
                  <p className="about-id-card__label">CGPA</p>
                  <p className="about-id-card__value highlight">{education.cgpa}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
