import type { Project } from '@/lib/site'

function ProjectRow({ project, showSpecs }: { project: Project; showSpecs: boolean }) {
  const sideLabel = project.tag === 'Open source' ? (project.meta ?? '') : project.tag
  const separateSource = showSpecs && project.repo && project.repo !== project.href

  const body = (
    <span>
      <span className="proj-n">{project.name}</span>
      <span className="row-d">{project.desc}</span>
      {showSpecs && project.spec && (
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

export function ProjectList({ projects, showSpecs = false }: { projects: Project[]; showSpecs?: boolean }) {
  return (
    <ul className="rows">
      {projects.map((project) => (
        <ProjectRow key={project.name} project={project} showSpecs={showSpecs} />
      ))}
    </ul>
  )
}
