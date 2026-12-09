import { BookOpenText, Mail } from 'lucide-react'
import { profile } from '../data/content.js'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <span className="hero__watermark" aria-hidden="true">Opinion</span>
      <div className="wrap hero__inner">
        <div className="hero__text">
          <p className="kicker">{profile.tagline}</p>
          <h1 className="hero__name">
            <span className="hero__line"><span>{profile.firstName}</span></span>
            <span className="hero__line"><span>{profile.lastName}</span></span>
          </h1>
          <p className="hero__pitch">{profile.pitch}</p>
          <div className="actions">
            <a className="btn btn--solid" href="#contact"><Mail aria-hidden="true" />Get in touch</a>
            <a className="btn btn--outline" href="#writing"><BookOpenText aria-hidden="true" />Read my work</a>
          </div>
        </div>
      </div>
    </section>
  )
}
