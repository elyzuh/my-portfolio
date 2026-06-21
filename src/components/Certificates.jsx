import { Award } from 'lucide-react'
import { certificates } from '../data'
import './Certificates.css'

export default function Certificates() {
  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <p className="frame-label">
          <span className="dot" style={{ background: 'var(--amber)' }} />
          Certificates
        </p>
        <h2 className="section-heading">Paper trail.</h2>

        <div className="cert__list">
          {certificates.map((cert) => (
            <div className="cert__item" key={cert.id}>
              <Award size={18} strokeWidth={1.8} className="cert__icon" />
              <div className="cert__content">
                <div className="cert__top">
                  <h3 className="cert__name">{cert.name}</h3>
                  <span className="cert__period">{cert.period}</span>
                </div>
                <p className="cert__org">{cert.org}</p>
                {cert.detail && <p className="cert__detail">{cert.detail}</p>}
                {cert.meta && <p className="cert__meta">{cert.meta}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
