import { Link } from 'react-router-dom'
import { Preview } from '../components/Preview'

export default function ProjectPage({ project, next }) {
  return (
    <article className="case">
      <h1>{project.name}</h1>
      <p>{project.category}</p>
      <div className="case-layout">
        <div>
          <figure>
            <Preview project={project} large eager />
            <figcaption>{project.caption}</figcaption>
          </figure>
          <div className="links">
            <a href={project.url}>{project.listing ? 'View on GitHub' : 'Open ' + project.name}</a>
            {project.listing && <a href={project.listing}>View on skills.sh</a>}
          </div>
        </div>
        <div className="case-text">
          <h2>{project.heading}</h2>
          {project.body.map(line => <p key={line}>{line}</p>)}
        </div>
      </div>
      <div className="case-end">
        <Link viewTransition to={'/work/' + next.slug}>Next project <strong>{next.name}</strong></Link>
        <Link viewTransition to="/#work">All projects</Link>
      </div>
    </article>
  )
}
