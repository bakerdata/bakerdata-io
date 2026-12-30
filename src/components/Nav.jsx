import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <header className="nav wrap">
      <Link to="/" aria-label="BakerData.IO home">
        <img src="/logo.png" alt="BakerData.IO" width="36" height="36" />
      </Link>
    </header>
  )
}
