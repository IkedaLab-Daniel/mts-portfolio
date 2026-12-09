import { ArrowRight, NotebookPen } from 'lucide-react'
import { articles } from '../data/content.js'

function ArticleCard({ a }) {
  return (
    <article className={`story${a.featured ? ' story--featured' : ''}`}>
      <div className="story__text">
        <p className="kicker">{a.kicker} · {a.issue}</p>
        <h3 className="story__title">
          <a href={`#/article/${a.slug}`}>{a.title}</a>
        </h3>
        <p className="story__dek">{a.dek}</p>
        <a className="btn btn--outline" href={`#/article/${a.slug}`} aria-label={`Read the full piece: ${a.title}`}>
          Read the full piece <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <aside className="story__aside">
        {a.byline && (
          <figure className="byline">
            <img src="/images/byline.png" alt="Markedrei Sangalang" width="162" height="154" />
            <figcaption><strong>By Markedrei Sangalang</strong>Opinion Editor</figcaption>
          </figure>
        )}
        <blockquote className="pullquote">“{a.quote}”</blockquote>
      </aside>
    </article>
  )
}

export default function Writing() {
  return (
    <section id="writing" className="section section--columns" data-reveal>
      <div className="wrap">
        <div className="section__head">
          <h2 className="section__title"><NotebookPen className="section__icon" aria-hidden="true" />Selected writing</h2>
          <span className="section__meta">From the opinion pages of The Equalizer</span>
        </div>
        {articles.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </section>
  )
}
