import { Mail, Phone, MapPin } from 'lucide-react'
import { profile } from '../data'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <p className="frame-label">
          <span className="dot" style={{ background: 'var(--amber)' }} />
          Contact
        </p>

        <h2 className="contact__heading">
          Got a brief, a project,
          <br />
          or just a good idea?
        </h2>

        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>

        <div className="contact__details">
          <a className="contact__detail" href={`mailto:${profile.email}`}>
            <Mail size={16} strokeWidth={1.8} />
            Email
          </a>
          <a className="contact__detail" href={`tel:+63${profile.phone.replace(/\s/g, '').slice(1)}`}>
            <Phone size={16} strokeWidth={1.8} />
            {profile.phone}
          </a>
          <span className="contact__detail">
            <MapPin size={16} strokeWidth={1.8} />
            {profile.location}
          </span>
        </div>
      </div>

      <div className="contact__ramp" aria-hidden="true" />
    </section>
  )
}
