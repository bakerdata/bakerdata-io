import { checkoutHref, checkoutTodo, DEV } from '../content'
import Price from './Price'

// Price + Stripe (or Skool) button.
export default function BuyButton({ offer, showPrice = true }) {
  const href = checkoutHref(offer)
  const external = href.startsWith('http')
  return (
    <div className="buy">
      {showPrice && <Price offer={offer} />}
      <a className="btn" href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>{offer.button || 'Buy'}</a>
      {DEV && checkoutTodo(offer).map(t => <span key={t} className="todo">{t}</span>)}
    </div>
  )
}
