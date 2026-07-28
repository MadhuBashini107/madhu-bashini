import { skills } from '../data/resume-data.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="skills" id="skills" ref={ref}>
      <div className="skills__header">
        <h2>SKILLS <br/> &rarr;</h2>
      </div>
      
      <div className="skills__content">
        {skills.map(category => (
          <div key={category.category} className="skills__category-box">
            <div className={`skills__icon-box skills__icon-box--${category.accent}`}>
              <span className="skills__icon-text">{category.category.substring(0, 2).toUpperCase()}</span>
            </div>
            <span className="skills__category-name">{category.category}</span>
            <div className="skills__tags">
               {category.items.slice(0, 2).map(item => (
                 <span key={item} className="skills__mini-tag">{item}</span>
               ))}
               {category.items.length > 2 && <span className="skills__mini-tag">+{category.items.length - 2}</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
