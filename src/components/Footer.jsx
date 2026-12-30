import site from '../content'

export default function Footer() {
  return (
    <footer className="footer wrap">
      <span>© {new Date().getFullYear()} BakerData.IO</span>
      <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
    </footer>
  )
}
