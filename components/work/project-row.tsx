import type { Project } from '@/lib/site'

function ProjectRow({ project, showDetails }: { project: Project; showDetails: boolean }) {
  const sideLabel = project.label ?? ''
  const separateSource = showDetails && project.repo && project.repo !== project.href

  const body = (
    <span>
      <span className="proj-n">{project.name}</span>
      <span className="row-d">{project.desc}</span>
      {showDetails && project.spec && (
        <span className="spec">
          <code>{project.spec.input}</code>
          <code>
            <i className="el" aria-hidden="true" />
            {project.spec.output}
          </code>
        </span>
      )}
    </span>
  )

  if (separateSource) {
    return (
      <li>
        <div className="row proj">
          <a className="proj-link" data-nav-item href={project.href} target="_blank" rel="noopener noreferrer">
            {body}
          </a>
          <span className="side-l">
            {sideLabel && <span>{sideLabel}</span>}
            <a className="side-src" href={project.repo} target="_blank" rel="noopener noreferrer">
              Source
            </a>
          </span>
        </div>
      </li>
    )
  }

  return (
    <li>
      <a className="row proj" data-nav-item href={project.href} target="_blank" rel="noopener noreferrer">
        {body}
        <span className="side-l">{sideLabel}</span>
      </a>
    </li>
  )
}

export function ProjectList({ projects, showDetails = false }: { projects: Project[]; showDetails?: boolean }) {
  return (
    <ul className="rows">
      {projects.map((project) => (
        <ProjectRow key={project.name} project={project} showDetails={showDetails} />
      ))}
    </ul>
  )
}
