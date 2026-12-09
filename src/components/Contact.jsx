import { Award, BriefcaseBusiness, Mail, Phone } from 'lucide-react'
import { profile } from '../data/content.js'
import FacebookIcon from './FacebookIcon.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section contact" data-reveal>
      <div className="wrap contact__inner">
        <img className="contact__avatar" src="/images/headshot.png" alt="" width="111" height="134" />
        <p className="kicker kicker--paper icon-link"><BriefcaseBusiness aria-hidden="true" />Now accepting OJT placements</p>
        <h2 className="contact__title">Have a story that needs telling? Let&rsquo;s write it.</h2>
        <ul className="contact__links">
          <li><a href={`mailto:${profile.email}`}><Mail aria-hidden="true" />{profile.email}</a></li>
          <li><a href={profile.phoneHref}><Phone aria-hidden="true" />{profile.phone}</a></li>
          <li>
            <a href={profile.facebook} target="_blank" rel="noreferrer">
              <FacebookIcon aria-hidden="true" />Facebook <span className="visually-hidden">(opens in a new tab)</span>↗
            </a>
          </li>
          <li>
            <a href={profile.credly} target="_blank" rel="noreferrer">
              <Award aria-hidden="true" />Credly badges <span className="visually-hidden">(opens in a new tab)</span>↗
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
