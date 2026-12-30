import site from '../content'
import Testimonial from '../components/Testimonial'
import ProjectList from '../components/ProjectList'
import BuyButton from '../components/BuyButton'
import { useTitle } from '../useTitle'

const { header, sections, contact } = site

export default function Home() {
  useTitle()
  return (
    <main>
      <section className="header wrap">
        <img className="header-photo" src={header.photo} alt={header.photoAlt} width="900" height="900" />
        <h1 className="header-title">{header.headline}</h1>
        <a className="btn btn-lg" href={header.cta.href}>{header.cta.label}</a>
      </section>

      <Section id="testimonials" title={sections.testimonials}>
        <div className="testimonials">
          {site.homeTestimonials.map(id => <Testimonial key={id} id={id} />)}
        </div>
      </Section>

      <Section id="offers" title={sections.offers}>
        <div className="offers">
          {site.offers.map(o => (
            <div key={o.slug} className="offer">
              <div>
                <h3>{o.name}</h3>
                <p>{o.short}</p>
              </div>
              <BuyButton offer={o} />
            </div>
          ))}
        </div>
        <p className="questions">
          {site.questions.text} <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </Section>

      {site.showProjects && (
        <Section id="projects" title={sections.projects}>
          <ProjectList projects={site.projects} />
        </Section>
      )}
    </main>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section wrap">
      <h2 className="label">{title}</h2>
      {children}
    </section>
  )
}
