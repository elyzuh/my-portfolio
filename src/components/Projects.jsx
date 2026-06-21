import { projects } from '../data'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <p className="frame-label">
          <span className="dot" style={{ background: 'var(--coral)' }} />
          Projects
        </p>
        <p className="section-sub">
          A remittance tracker, a finance app, and a dorm-management
          prototype — spanning database design, full-stack development, and
          UI/UX work end to end.
        </p>

        <div className="projects__grid">
          {projects.map((project) => (
            <article className={`project-card swatch-${project.swatch}`} key={project.id}>
              <div className="project-card__swatch" aria-hidden="true" />
              <div className="project-card__body">
                <p className="project-card__period">{project.period}</p>
                <h3 className="project-card__name">{project.name}</h3>
                <p className="project-card__tagline">{project.tagline}</p>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__stack">
                  {project.stack.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
