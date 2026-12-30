import { isTodo, DEV, fill } from '../content'

// Renders a site.json string. TODOs render as a dashed placeholder in dev, nothing in prod.
export default function Text({ children, as: Tag = 'span', ...rest }) {
  if (isTodo(children)) return DEV ? <Tag {...rest}><span className="todo">{children}</span></Tag> : null
  return <Tag {...rest}>{fill(children)}</Tag>
}

export function Todo({ value }) {
  return DEV && isTodo(value) ? <span className="todo">{value}</span> : null
}
