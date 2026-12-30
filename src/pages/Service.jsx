import { Link, useParams } from 'react-router-dom'
import { offer as findOffer, project } from '../content'
import BuyButton from '../components/BuyButton'
import Sections from '../components/Sections'
import ProjectList from '../components/ProjectList'
import Testimonial from '../components/Testimonial'
import NotFound from './NotFound'
import { useTitle } from '../useTitle'

export default function Service() {
  const { slug } = useParams()
  const o = findOffer(slug)
  useTitle(o?.name)
  if (!o?.sections) return <NotFound />
  const cases = (o.caseStudies || []).map(project).filter(Boolean)

  return (
    <main className="page wrap">
      <Link className="back" to="/#offers">← Offers</Link>
      <h1 className="page-title">{o.name}</h1>
      <p className="lede">{o.summary}</p>
      {o.forWho && <p className="for-who">{o.forWho}</p>}
      <BuyButton offer={o} />

      <Sections sections={o.sections} />

      {cases.length > 0 && (
        <section className="detail">
          <h2 className="label">Case studies</h2>
          <div className="detail-body"><ProjectList projects={cases} /></div>
        </section>
      )}

      {o.testimonial && <Testimonial id={o.testimonial} className="testimonial-feature" full />}

      <div className="page-foot"><BuyButton offer={o} /></div>
    </main>
  )
}
