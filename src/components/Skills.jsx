import { skills } from '../data/resume-data.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="skills__header">
        <h2>TECHNICAL SKILLS</h2>
      </div>
      
      <div className="skills__bento">
        {skills.map((category, i) => (
          <div key={category.category} className={`skills__card skills__card--${category.accent}`}>
            <div className="skills__card-top">
              <span className="skills__card-id">0{i + 1}</span>
              <h3 className="skills__card-title">{category.category}</h3>
            </div>
            <div className="skills__card-tags">
              {category.items.map(item => (
                <span key={item} className="skills__tag">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
