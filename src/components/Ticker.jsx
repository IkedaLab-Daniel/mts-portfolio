import { ticker } from '../data/content.js'

export default function Ticker() {
  const items = [...ticker, ...ticker]
  return (
    <div className="ticker" aria-label={ticker.join(', ')}>
      <div className="ticker__track" aria-hidden="true">
        {items.map((t, i) => (
          <span key={i} className="ticker__item">{t}</span>
        ))}
      </div>
    </div>
  )
}
