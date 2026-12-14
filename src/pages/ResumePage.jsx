import { Link } from 'react-router-dom'
import { Preview } from '../components/Preview'
import { certifications, education, experiences, projects, skills, summary, profile } from '../data/resumeData'
import pdf from '../assets/Shivam_Pandiya_Resume.pdf'

function Job({ job }) {
  return (
    <article className="job">
      <h3>{job.company}</h3>
      <div className="roles">
        {job.roles.map(([role, date]) => (
          <div key={role} className="role">
            <strong>{role}</strong>
            <span>{date || job.duration}</span>
          </div>
        ))}
      </div>
      {job.context && <p>{job.context}</p>}
      <ul>{job.achievements.map(line => <li key={line}>{line}</li>)}</ul>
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
  const image = <Preview project={item} compact />
  return (
    <article className="project-row" id={item.slug} tabIndex={-1}>
      {item.body ? <Link to={to} viewTransition>{image}</Link>
        : item.url ? <a href={item.url}>{image}</a> : image}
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

function Skills() {
  return (
    <section id="skills" tabIndex={-1}>
      <h2>Skills</h2>
      {skills.map(({ area, items, example }) => {
        const project = projects.find(item => item.name === example)
        return (
          <div key={area} className="skill-group">
            <div>
              <h3>{area}</h3>
              <Link to={'#' + project.slug} state={{ sectionLink: true }} aria-label={'See ' + example + ' in projects'}>
                {example}<span aria-hidden="true"> ↑</span>
              </Link>
            </div>
            <ul>{items.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </div>
        )
      })}
    </section>
  )
}

export default function ResumePage() {
  return (
    <div className="resume">
      <div className="resume-intro">
        <p>{summary}</p>
        <a href={pdf} download="Shivam_Pandiya_Product_Manager_Resume.pdf">Download PDF</a>
      </div>
      <section className="split" id="summary">
        <h2>Summary</h2>
        <p>{profile}</p>
      </section>
      <section className="split" id="experience" tabIndex={-1}>
        <h2>Experience</h2>
        <div>{experiences.map(job => <Job key={job.company} job={job} />)}</div>
      </section>
      <section id="projects" tabIndex={-1}>
        <h2>Projects</h2>
        <div className="projects">{projects.map(item => <Project key={item.name} item={item} />)}</div>
      </section>
      <Skills />
      {[['Certifications', certifications], ['Education', education]].map(([label, list]) => (
        <section key={label} className="split" id={label.toLowerCase()} tabIndex={-1}>
          <h2>{label}</h2>
          <dl>{list.map(([term, text]) => (
            <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
          ))}</dl>
        </section>
      ))}
    </div>
  )
}
