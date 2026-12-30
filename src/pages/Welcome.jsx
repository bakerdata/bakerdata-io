import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { offer as findOffer, realLink, shown, isTodo, DEV } from '../content'
import Text from '../components/Text'
import NotFound from './NotFound'
import { useTitle } from '../useTitle'

// Stripe redirects here after payment (set as the Payment Link's confirmation page).
export default function Welcome() {
  const { slug } = useParams()
  const o = findOffer(slug)
  useTitle('Welcome aboard')
  useEffect(() => {
    const m = document.createElement('meta')
    m.name = 'robots'; m.content = 'noindex'
    document.head.appendChild(m)
    return () => m.remove()
  }, [])
  if (!o?.welcome) return <NotFound />
  const steps = shown(o.welcome.steps)
  const need = shown(o.welcome.need)

  return (
    <main className="page wrap welcome">
      <p className="kicker">{o.name}</p>
      <h1 className="page-title">Payment received. Let's get started.</h1>
      <p className="lede">Stripe will email your receipt.</p>

      {steps.length > 0 && (
        <ol className="welcome-steps">
          {steps.map((s, i) => {
            const href = realLink(s.href)
            return (
              <li key={i}>
                <span className="numeral">{['I', 'II', 'III', 'IV'][i]}</span>
                <span className="welcome-step">
                  <Text>{s.title}</Text>
                  {href && <a className="btn" href={href} target="_blank" rel="noopener">{isTodo(s.title) ? 'Open' : s.title}</a>}
                  {DEV && isTodo(s.href) && <span className="todo">{s.href}</span>}
                </span>
              </li>
            )
          })}
        </ol>
      )}

      {need.length > 0 && (
        <section className="detail">
          <h2 className="label">What I need from you</h2>
          <ul className="items detail-body">{need.map(n => <Text as="li" key={n}>{n}</Text>)}</ul>
        </section>
      )}
    </main>
  )
}
