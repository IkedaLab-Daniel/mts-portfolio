import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import { articles, profile } from '../data/content.js'
import Brand from './Brand.jsx'

export default function ArticlePage({ article }) {
  const other = articles.find((a) => a.slug !== article.slug)
  return (
    <>
      <header className="masthead">
        <div className="wrap masthead__inner">
          <a href="#writing" className="masthead__brand" aria-label="Back to MTS portfolio">
            <ArrowLeft className="masthead__back" aria-hidden="true" />
            <Brand />
          </a>
          <span className="masthead__edition">{article.kicker}</span>
        </div>
      </header>
      <main className="reader">
        <article className="reader__inner">
          <p className="kicker">{article.kicker} · {article.issue}</p>
          <h1 className="reader__title">{article.title}</h1>
          <p className="reader__dek">{article.dek}</p>
          <div className="reader__byline">
            <img src="/images/headshot.png" alt="" width="111" height="134" />
            <div>
              <strong>By {profile.name}</strong>
              <span>Opinion Head / Editor, The Equalizer</span>
            </div>
          </div>
          <div className="reader__body">
            {article.body.map((p, i) => (
              <p key={i} className={i === 0 ? 'dropcap' : undefined}>{p}</p>
            ))}
            {article.signoff && <p className="reader__signoff">{article.signoff}</p>}
          </div>
        </article>
        {other && (
          <aside className="reader__next">
            <p className="kicker">Read next</p>
            <a href={`#/article/${other.slug}`}>
              {other.title} <ArrowRight className="icon-inline" aria-hidden="true" />
            </a>
          </aside>
        )}
      </main>
      <footer className="footer">
        <div className="wrap footer__inner">
          <a href="#top" className="icon-link"><ArrowLeft aria-hidden="true" />Back to portfolio</a>
          <span className="icon-link"><MapPin aria-hidden="true" />{profile.location}</span>
        </div>
      </footer>
    </>
  )
}
