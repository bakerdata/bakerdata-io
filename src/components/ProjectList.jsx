import { Link } from 'react-router-dom'
import { shown, projectHref, isTodo, DEV } from '../content'
import Text from './Text'

export default function ProjectList({ projects }) {
  const list = shown(projects)
  if (!list.length) return null
  return (
    <ul className="projects">
      {list.map(p => <li key={p.slug}><ProjectRow p={p} /></li>)}
    </ul>
  )
}

function ProjectRow({ p }) {
  const link = projectHref(p)
  const inner = (
    <>
      <span className="project-logo" aria-hidden="true">
        {p.logo ? <img src={p.logo} alt="" /> : <span>{p.name[0]}</span>}
      </span>
      <span className="project-main">
        <span className="project-name">{p.name}{link && <span className="arrow">{link.to ? '→' : '↗'}</span>}</span>
        {isTodo(p.summary) ? <Text>{p.summary}</Text> : <span className="project-summary">{p.summary}</span>}
      </span>
      <span className="project-meta">
        <span>{p.tag}</span>
        {p.client && <span>with {p.client}</span>}
        {DEV && p.draft && <span className="todo">draft</span>}
        {DEV && p.caseStudy?.draft && <span className="todo">case study is draft</span>}
      </span>
    </>
  )
  const cls = `project${p.draft ? ' is-draft' : ''}`
  if (link?.to) return <Link className={cls} to={link.to}>{inner}</Link>
  if (link?.href) return <a className={cls} href={link.href} target="_blank" rel="noopener">{inner}</a>
  return <div className={cls}>{inner}</div>
}
