import './Navbar.css'
import { navLinks } from '../data/content'

export default function Navbar() {
  return (
    <nav aria-label="Main">
      <a className="logo" href="#top" aria-label="Vijay Kumar, back to top">
        <img src="/logo.webp" alt="" width="50" height="50" />
        <span>Vijay Kumar</span>
      </a>
      <div className="nl">
        {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </div>
      <a className="lt" href="#contact"><i>→</i><span>Let us talk</span></a>
    </nav>
  )
}
