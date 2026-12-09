import { useEffect, useState } from 'react'
import Masthead from './components/Masthead.jsx'
import Ticker from './components/Ticker.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Editorial from './components/Editorial.jsx'
import Writing from './components/Writing.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ArticlePage from './components/ArticlePage.jsx'
import { articles } from './data/content.js'
import { useReveal } from './useReveal.js'

// Tiny hash router: "#/article/<slug>" opens a full article, anything else is the home page.
function useRoute() {
  const read = () => {
    const m = window.location.hash.match(/^#\/article\/([\w-]+)/)
    return m ? m[1] : null
  }
  const [slug, setSlug] = useState(read)
  useEffect(() => {
    const onHash = () => setSlug(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return slug
}

export default function App() {
  const slug = useRoute()
  const article = articles.find((a) => a.slug === slug)
  useReveal(slug)

  useEffect(() => {
    if (article) {
      window.scrollTo(0, 0)
      return
    }
    // Coming back from an article to a section link (e.g. #writing): scroll once the home page has rendered.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [article])

  const progress = <div className="scroll-progress" aria-hidden="true" />

  if (article) {
    return (
      <>
        {progress}
        <ArticlePage article={article} />
      </>
    )
  }

  return (
    <>
      {progress}
      <a className="skip-link" href="#main">Skip to content</a>
      <Masthead />
      <Ticker />
      <main id="main">
        <Hero />
        <About />
        <Editorial />
        <Writing />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
