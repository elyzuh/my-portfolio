import { experience } from '../data'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <p className="frame-label">
          <span className="dot" style={{ background: 'var(--magenta)' }} />
          Experience
        </p>
        <h2 className="section-heading">Where the hours went.</h2>
        <p className="section-sub">
          PR design, freelance commissions, community involvement, and one
          stretch behind a POS counter — roughly in the order they happened.
        </p>

        <ol className="timeline">
          {experience.map((job) => (
            <li className="timeline__item" key={job.id}>
              <div className="timeline__marker" aria-hidden="true">
                <span className="timeline__dot" />
              </div>
              <div className="timeline__content">
                <p className="timeline__period">{job.period}</p>
                <h3 className="timeline__role">{job.role}</h3>
                <p className="timeline__org">{job.org}</p>
                <ul className="timeline__points">
                  {job.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
