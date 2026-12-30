import { Link } from 'react-router-dom'
import { shown, isShown, isTodo, realLink, DEV } from '../content'
import Text from './Text'

// Renders a list of {heading, items | steps | images | results, note} blocks from site.json.
// Blocks whose content is all TODO disappear from the live site.
export default function Sections({ sections }) {
  const visible = (sections || []).filter(s =>
    shown(s.items).length || shown(s.steps).length || shown(s.results?.map(r => r.value)).length ||
    (s.images || []).some(img => DEV || realLink(img.src))
  )
  return visible.map(s => (
    <section key={s.heading} className="detail">
      <h2 className="label">{s.heading}</h2>
      <div className="detail-body">
        {s.items && (
          <ul className="items">
            {shown(s.items).map(item => <Text as="li" key={item}>{item}</Text>)}
          </ul>
        )}
        {s.steps && (
          <ol className="steps">
            {shown(s.steps).map(step => (
              <li key={step.title}>
                <strong>{step.href ? <Link to={step.href}>{step.title}</Link> : step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        )}
        {s.note && <p className="note">{s.note}</p>}
        {s.images && (
          <div className="shots">
            {s.images.filter(img => DEV || realLink(img.src)).map(img => (
              <figure key={img.caption}>
                {realLink(img.src) ? <img src={img.src} alt={img.alt} loading="lazy" /> : <div className="shot-empty"><Text>{img.src}</Text></div>}
                <figcaption>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {s.results && <Results results={s.results} />}
      </div>
    </section>
  ))
}

// Every number shown carries a numbered definition underneath it.
function Results({ results }) {
  const list = results.filter(r => isShown(r.value))
  if (!list.length) return null
  return (
    <>
      <ul className="metrics">
        {list.map((r, i) => (
          <li key={i}>
            <Text as="strong">{r.value}</Text>
            <span><Text>{r.label}</Text><sup>{i + 1}</sup></span>
          </li>
        ))}
      </ul>
      <ol className="definitions">
        {list.map((r, i) => <li key={i}>{isTodo(r.definition) ? <Text>{r.definition}</Text> : r.definition}</li>)}
      </ol>
    </>
  )
}
