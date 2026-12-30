import { Link } from 'react-router-dom'
import { useTitle } from '../useTitle'

export default function NotFound() {
  useTitle('Not found')
  return (
    <main className="wrap page">
      <h1 className="page-title">Page not found.</h1>
      <Link className="back" to="/">← Home</Link>
    </main>
  )
}
