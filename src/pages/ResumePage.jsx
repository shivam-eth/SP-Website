import { Link } from 'react-router-dom'
import { Preview } from '../components/Preview'
import { certifications, education, experiences, projects, skills, summary } from '../data/resumeData'
import pdf from '../assets/Shivam_Pandiya_Resume.pdf'

function Job({ job }) {
  return (
    <article className="job">
      <div className="pair"><h3>{job.company}</h3><span>{job.duration}</span></div>
      {job.roles.map(([role, date]) => (
        <div key={role} className="pair role"><strong>{role}</strong>{date && <span>{date}</span>}</div>
      ))}
      {job.achievements.length === 1 ? <p>{job.achievements[0]}</p> :
        <ul>{job.achievements.map(line => <li key={line}>{line}</li>)}</ul>}
      {job.more && (
        <details>
          <summary>More at {job.company}</summary>
          <ul>{job.more.map(line => <li key={line}>{line}</li>)}</ul>
        </details>
      )}
    </article>
  )
}

function Project({ item }) {
  const to = '/work/' + item.slug
  const image = item.slug && <Preview project={item} compact />
  return (
    <article className="project-row">
      {image && (item.body
        ? <Link to={to} viewTransition>{image}</Link>
        : <a href={item.url}>{image}</a>)}
      <div className="project-info">
        <div className="pair">
          <h3>{item.body ? <Link to={to} viewTransition>{item.name}</Link> : item.name}</h3>
          <span>{item.category}</span>
        </div>
        <p>{item.summary}</p>
        {item.url && <a href={item.url} aria-label={item.listing ? 'View on GitHub, AI Slop Detector' : 'View product, ' + item.name}>
          {item.listing ? 'View on GitHub' : 'View product'}
        </a>}
      </div>
    </article>
  )
}

export default function ResumePage() {
  return (
    <div className="resume">
      <h1 className="title">Product Manager<span className="sr-only"> résumé for Shivam Pandiya</span></h1>
      <div className="resume-intro">
        <p>{summary}</p>
        <a href={pdf} download="Shivam_Pandiya_Product_Manager_Resume.pdf">Download PDF</a>
      </div>
      <section className="split">
        <h2>Experience</h2>
        <div>{experiences.map(job => <Job key={job.company} job={job} />)}</div>
      </section>
      <section>
        <h2>Projects</h2>
        <div className="projects">{projects.map(item => <Project key={item.name} item={item} />)}</div>
      </section>
      {[['Skills', skills], ['Certifications', certifications], ['Education', education]].map(([label, list]) => (
        <section key={label} className="split">
          <h2>{label}</h2>
          <dl>{list.map(([term, text]) => (
            <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
          ))}</dl>
        </section>
      ))}
    </div>
  )
}
