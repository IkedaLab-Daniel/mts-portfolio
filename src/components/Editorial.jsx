import { BookOpen, LayoutTemplate, Newspaper } from 'lucide-react'
import { editorial } from '../data/content.js'

// One icon per editorial.work item, in the same order.
const workIcons = [Newspaper, BookOpen, LayoutTemplate]

export default function Editorial() {
  return (
    <section id="editorial" className="section section--ink" data-reveal>
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title"><Newspaper className="section__icon" aria-hidden="true" />Editorial experience</h2>
          <span className="section__meta">{editorial.period}</span>
        </div>
        <div className="editorial">
          <div>
            <p className="kicker kicker--rose">{editorial.publication}</p>
            <h3 className="editorial__role">{editorial.role}</h3>
            <p className="editorial__summary">{editorial.summary}</p>
          </div>
          <ul className="editorial__list">
            {editorial.work.map((w, i) => {
              const Icon = workIcons[i] ?? Newspaper
              return (
                <li key={w.title}>
                  <Icon className="editorial__icon" aria-hidden="true" />
                  <div>
                    <strong>{w.title}</strong>
                    <span>{w.text}</span>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
