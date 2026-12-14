import { Link, useViewTransitionState } from 'react-router-dom'

const widths = { instanodes: 1200, blockmaze: 1064, tomi: 898, "ai-slop-detector": 1185, blockdag: 880 }

export function Preview({ project, large = false, eager = false, compact = false }) {
  const { slug, alt } = project
  const path = (project.illustration ? '/artwork/' : '/work-images/') + slug
  const transitioning = useViewTransitionState('/work/' + slug)
  const sizes = compact ? '(max-width: 700px) 94vw, 258px' : large ? '610px' : '(max-width: 700px) 94vw, (max-width: 1072px) 45vw, 478px'
  const width = project.illustration ? 880 : widths[slug]
  return (
    <span className={'preview ' + slug} style={{ viewTransitionName: transitioning ? 'preview-' + slug : 'none' }}>
      <img src={path + '.webp'} alt={alt} sizes={sizes}
        srcSet={`${path}-small.webp 480w, ${path}.webp ${width}w`}
        fetchPriority={eager && (large || slug === "instanodes") ? "high" : undefined} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </span>
  )
}

export function WorkCard({ project, index }) {
  return (
    <article className="work-card">
      <Link className="project-link" to={'/work/' + project.slug} viewTransition>
        <Preview project={project} eager={index < 2} />
        <h3>{project.name}</h3>
      </Link>
      {project.url ? <a href={project.url} className="source" aria-label={project.source + ' for ' + project.name}>{project.source}</a>
        : <Link to={'/work/' + project.slug} className="source" aria-label={"Read the case for " + project.name} viewTransition>Read the case</Link>}
      <p>{project.summary}</p>
    </article>
  )
}
