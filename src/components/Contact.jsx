import { personal } from '../data/resume-data';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="contact__container">
        <div className="contact__header">
          <h2 className="contact__headline">
            LET'S BUILD<br />SOMETHING<br />AMAZING<br />TOGETHER.
          </h2>
        </div>
        <div className="contact__content">
          <div className="contact__actions">
            <a href={`mailto:${personal.email}`} className="contact__cta">EMAIL ME &rarr;</a>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="contact__cta contact__cta--outline">GITHUB</a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="contact__cta contact__cta--outline">LINKEDIN</a>
            <a href={personal.huggingface} target="_blank" rel="noopener noreferrer" className="contact__cta contact__cta--outline">HUGGINGFACE</a>
          </div>

          <div className="contact__info">
            <p><a href={`mailto:${personal.email}`}>{personal.email}</a></p>
            <p>{personal.phone}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
