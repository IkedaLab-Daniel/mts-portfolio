import { MapPin } from 'lucide-react'
import { profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>© 2026 {profile.name}</span>
        <span className="icon-link"><MapPin aria-hidden="true" />{profile.location}</span>
      </div>
    </footer>
  )
}
