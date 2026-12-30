import { Link, useParams } from 'react-router-dom'
import { project, offer, isShown, realLink } from '../content'
import Text, { Todo } from '../components/Text'
import Sections from '../components/Sections'
import Testimonial from '../components/Testimonial'
import NotFound from './NotFound'
import { useTitle } from '../useTitle'

export default function CaseStudy() {
  const { slug } = useParams()
  const p = project(slug)
  useTitle(p?.name)
  if (!p?.caseStudy || !isShown(p) || !isShown(p.caseStudy)) return <NotFound />
  const service = offer(p.service)
  const url = realLink(p.url)

  return (
    <main className="page wrap">
      <Link className="back" to="/#projects">← Projects</Link>
      <p className="kicker">{p.tag}{p.client && <> · with {p.client}</>}</p>
      <h1 className="page-title">{p.name}</h1>
      <Text as="p" className="lede">{p.summary}</Text>
      {url ? <a className="visit" href={url} target="_blank" rel="noopener">Visit {p.name} ↗</a> : <Todo value={p.url} />}

      <Sections sections={p.caseStudy.sections} />
      {p.testimonial && <Testimonial id={p.testimonial} className="testimonial-feature" full />}

      {service && (
        <Link className="related" to={service.sections ? `/services/${service.slug}` : '/#offers'}>
          <span className="label">The service behind this</span>
          <span className="related-name">{service.name} <span className="arrow">→</span></span>
        </Link>
      )}
    </main>
  )
}
