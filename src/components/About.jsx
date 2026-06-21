import { GraduationCap } from 'lucide-react'
import { education } from '../data'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <p className="frame-label">
          <span className="dot" style={{ background: 'var(--violet)' }} />
          About M
        </p>

        <div className="about__grid">
          <div className="about__intro">
            <h2 className="section-heading">
              Education
            </h2>
    
          </div>

          <div className="about__card">
            <div className="about__card-head">
              <GraduationCap size={20} strokeWidth={1.8} />
              <span>{education.period}</span>
            </div>
            <h3 className="about__school">{education.school}</h3>
            <p className="about__address">{education.address}</p>
            <p className="about__degree">{education.degree}</p>

            <p className="about__thesis-label">Thesis</p>
            <p className="about__thesis">{education.thesis}</p>

            <p className="about__coursework-label">Relevant coursework</p>
            <div className="about__chips">
              {education.coursework.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
