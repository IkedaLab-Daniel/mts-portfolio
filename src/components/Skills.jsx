import { GraduationCap, Network, PenLine, Sparkles, Users } from 'lucide-react'
import { skills, education } from '../data/content.js'

const groups = [
  ['The words side', skills.words, PenLine],
  ['The tech side', skills.tech, Network],
  ['How I work', skills.soft, Users],
]

export default function Skills() {
  return (
    <section className="section section--ruled" aria-labelledby="skills-title" data-reveal>
      <div className="wrap">
        <h2 id="skills-title" className="section__title"><Sparkles className="section__icon" aria-hidden="true" />Skills &amp; education</h2>
        <div className="skills">
          {groups.map(([title, list, Icon]) => (
            <div key={title}>
              <h3 className="skills__title"><Icon aria-hidden="true" />{title}</h3>
              <ul className="tags">
                {list.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="skills__title"><GraduationCap aria-hidden="true" />Education</h3>
            <ul className="edu">
              {education.map((e) => (
                <li key={e.school}>
                  <img className="edu__logo" src={e.logo} alt="" width="56" height="56" loading="lazy" />
                  <div className="edu__text">
                    <strong>{e.school}</strong>
                    <span>{e.detail}</span>
                    <span className="edu__years">{e.years}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
