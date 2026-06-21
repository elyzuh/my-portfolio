import { profile } from '../data'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {profile.shortName}</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
