import site from './site.json'

export default site

// Gaps are written as "TODO: …" in site.json. They show as placeholders while
// developing and are dropped from the production build. Same for "draft": true.
export const DEV = import.meta.env.DEV
export const isTodo = v => typeof v === 'string' && v.startsWith('TODO:')
export const isShown = v => DEV || !(isTodo(v) || v?.draft)
export const shown = list => (list || []).filter(isShown)
export const realLink = v => (v && !isTodo(v) ? v : null)

// "{years}" → years since the Sistine Chapel ceiling was finished (1512).
export const fill = s => (typeof s === 'string' ? s.replaceAll('{years}', new Date().getFullYear() - 1512) : s)

export const mailto = subject => `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`

export const project = slug => site.projects.find(p => p.slug === slug)
export const offer = slug => site.offers.find(o => o.slug === slug)
export const testimonial = key => site.testimonials[key]

// A project links to its case study once that's published, otherwise to the live site.
export const projectHref = p => {
  if (p.caseStudy && isShown(p.caseStudy) && isShown(p)) return { to: `/work/${p.slug}` }
  const url = realLink(p.url)
  return url ? { href: url } : null
}

// Promo pricing (and its own Stripe link) switches itself off after `until`
// (end of that day in the visitor's time zone).
export function activePromo(o, now = new Date()) {
  return o.promo && now <= new Date(`${o.promo.until}T23:59:59`) ? o.promo : null
}

export function price(o) {
  const promo = activePromo(o)
  const until = promo && new Date(`${promo.until}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return { now: promo ? promo.price : o.price, was: promo ? o.price : null, label: promo?.label, until, currency: o.currency, per: o.per }
}

// Stripe Payment Link (the promo one while the promo runs), tagged so each sale
// shows which page it came from. Falls back to an email until a link is set.
export function checkoutHref(o) {
  const link = realLink(activePromo(o)?.checkout) || realLink(o.checkout)
  if (!link) return mailto(o.name)
  try {
    const url = new URL(link)
    if (url.hostname.endsWith('stripe.com')) url.searchParams.set('client_reference_id', `bakerdata_${o.slug}`)
    return url.toString()
  } catch {
    return link
  }
}

export const checkoutTodo = o => {
  const promo = activePromo(o)
  return [promo?.checkout, o.checkout].filter(isTodo)
}
