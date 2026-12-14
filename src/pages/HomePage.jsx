import { Link } from 'react-router-dom'
import { contact, intro, work, decisions } from '../data/story'
import { WorkCard } from '../components/Preview'
import PixelCat from '../components/PixelCat'
import Life from '../components/home/Life'

export default function HomePage() {
  return (
    <>
      <div className="intro">
        <p>{intro}</p>
        <div className="availability">
          <p>I’m open to Product Manager roles.</p>
          <div className="links">
            <Link className="small-resume" to="/resume" viewTransition>Résumé</Link>
            <a href={'mailto:' + contact.email}>Email me</a>
            <a className="intro-social" href={contact.linkedin}>LinkedIn</a>
          </div>
        </div>
      </div>
      <section id="work" aria-labelledby="work-title" tabIndex={-1}>
        <div className="work-heading"><h2 id="work-title">Selected work</h2><PixelCat /></div>
        <div className="work-grid">
          {work.map((project, index) => <WorkCard project={project} key={project.slug} index={index} />)}
        </div>
      </section>
      <section className="decisions" aria-labelledby="decisions-title">
        <h2 id="decisions-title">Product decisions</h2>
        {decisions.map(item => (
          <details key={item.label} name="decisions">
            <summary><strong>{item.label}</strong><span>{item.summary}</span></summary>
            <p>{item.detail}</p>
          </details>
        ))}
      </section>
      <Life />
    </>
  )
}
