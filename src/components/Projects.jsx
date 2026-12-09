import { FolderKanban } from 'lucide-react'
import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <section id="projects" className="section section--ruled" data-reveal>
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title"><FolderKanban className="section__icon" aria-hidden="true" />Projects</h2>
          <span className="section__meta">Where I lead, document and communicate</span>
        </div>
        <ol className="projects">
          {projects.map((p, i) => (
            <li key={p.title} className="project">
              <span className="project__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="kicker">{p.role}</p>
                <h3 className="project__title">{p.title}</h3>
                <p className="project__text">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
