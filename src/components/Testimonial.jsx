import { testimonial, isShown, realLink } from '../content'
import Text from './Text'

const initials = name => {
  const w = name.split(/\s+/)
  return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase()
}

// Shows the person's photo once `photo` is set; until then, a circle with their initials.
export default function Testimonial({ id, full = false, className = '' }) {
  const t = typeof id === 'string' ? testimonial(id) : id
  if (!t || !isShown(t)) return null
  const paragraphs = full || !t.excerpt ? t.paragraphs : [t.excerpt]
  const photo = realLink(t.photo)
  return (
    <figure className={`testimonial ${className}`}>
      <blockquote>
        {paragraphs.map((p, i) => <Text as="p" key={i}>{p}</Text>)}
      </blockquote>
      <figcaption>
        {photo
          ? <img className="avatar" src={photo} alt="" width="48" height="48" loading="lazy" />
          : <span className="avatar avatar-empty" aria-hidden="true">{initials(t.name)}</span>}
        <span className="testimonial-who">
          <span className="testimonial-name">{t.name}</span>
          <span>{t.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}
