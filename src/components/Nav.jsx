import { Download } from 'lucide-react'
import { profile } from '../data'
import './Nav.css'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner container">
        <a href="#top" className="nav__brand">
          <span className="nav__swatch" aria-hidden="true" />
          <span className="nav__name">{profile.shortName}</span>
        </a>

        <nav className="nav__links" aria-label="Section navigation">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}


/*
for downloading files etc...

        <a
          className="nav__resume"
          href="./Katrina_Ventura_Resume.pdf"
          download
        >
          <Download size={14} strokeWidth={2} />
          <span>Resume</span>
        </a>
        */