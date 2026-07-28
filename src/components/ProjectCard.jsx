export default function ProjectCard({ project, index }) {
  const colors = ['--accent-magenta', '--accent-teal', '--accent-yellow', '--accent-green'];
  const bgColor = `var(${colors[index % colors.length]})`;

  return (
    <article className="project-window">
      <div className="project-window__bar">
        <span className="project-window__title-text">{project.title.toUpperCase()}</span>
        <div className="project-window__controls">
          <span className="btn-min"></span>
          <span className="btn-max"></span>
          <span className="btn-close"></span>
        </div>
      </div>
      
      <div className="project-window__content" style={{ backgroundColor: bgColor }}>
        <div className="project-window__visual">
          <span className="project-window__visual-text">{project.title.substring(0, 2).toUpperCase()}</span>
        </div>
        
        <div className="project-window__details">
          {project.subtitle && <p className="project-window__subtitle">{project.subtitle}</p>}
          <p className="project-window__desc">{project.highlights[0]}</p>
          
          <div className="project-window__stack">
            {project.stack.slice(0, 4).map(tech => (
              <span key={tech} className="project-window__tech">{tech}</span>
            ))}
          </div>
          
          <button className="project-window__cta">EXECUTE &rarr;</button>
        </div>
      </div>
    </article>
  );
}
