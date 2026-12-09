import { UserRound } from 'lucide-react'
import { about } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="section section--ruled" data-reveal>
      <div className="wrap split">
        <h2 className="section__title"><UserRound className="section__icon" aria-hidden="true" />About</h2>
        <div className="about__body">
          {about.map((p, i) => (
            <p key={i} className={i === 0 ? 'dropcap' : undefined}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
