import { skills } from '../data'
import './Skills.css'

const ACCENTS = ['var(--coral)', 'var(--magenta)', 'var(--violet)', 'var(--amber)']

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">

        <h2 className="section-heading">Skills</h2>
        <div className="skills__list">
          {skills.map((group, i) => (
            <div className="skills__row" key={group.category}>
              <p className="skills__category">{group.category}</p>
              <div className="skills__chips">
                {group.items.map((item) => (
                  <span
                    className="chip skill-chip"
                    key={item}
                    style={{ '--chip-accent': ACCENTS[i % ACCENTS.length] }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
