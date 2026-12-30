import { price } from '../content'

export default function Price({ offer, className = '' }) {
  const p = price(offer)
  return (
    <span className={`price ${className}`}>
      {p.was && <s className="price-was" aria-label={`was ${p.was}`}>{p.was}</s>}
      <span className="price-now">{p.now}</span>
      {p.currency && <span className="price-unit">{p.currency}</span>}
      {p.per && <span className="price-unit">/ {p.per}</span>}
      {p.until && <span className="price-until">{p.label} until {p.until}</span>}
    </span>
  )
}
