import Brand from './Brand.jsx'

const links = [
  ['About', '#about'],
  ['Editorial', '#editorial'],
  ['Writing', '#writing'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

export default function Masthead() {
  return (
    <header className="masthead">
      <div className="wrap masthead__inner">
        <a href="#top" className="masthead__brand" aria-label="MTS, back to top">
          <Brand />
        </a>
        <nav aria-label="Sections" className="masthead__nav">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
