import type { Project } from '@/lib/site'
import { ProjectMark } from '@/components/work/project-mark'

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul>
      {projects.map((project) => (
        <ProjectRow key={project.name} project={project} />
      ))}
    </ul>
  )
}

function ProjectRow({ project }: { project: Project }) {
  const showRepo = project.repo && project.repo !== project.href
  const detail = project.repo ? project.meta : project.tag

  return (
    <li className="relative -mx-3 grid grid-cols-[22px_minmax(0,1fr)] gap-x-3 rounded-xl px-3 py-3 transition-colors duration-200 has-[a[data-nav-item]:hover]:bg-surface has-[a[data-nav-item]:focus-visible]:bg-surface">
      <ProjectMark icon={project.icon} className="mt-px" />
      <div>
        <div className="flex items-baseline gap-2.5 leading-6">
          <h3 className="text-[16px] font-medium text-foreground">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-nav-item
              className="outline-none after:absolute after:inset-0 after:rounded-xl"
            >
              {project.name}
            </a>
          </h3>
          {detail && (
            <>
              <span className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-border-strong" aria-hidden="true" />
              <span className="text-[14px] text-foreground-subtle tabular-nums">{detail}</span>
            </>
          )}
        </div>
        <p className="mt-0.5 text-[15px] leading-[1.6] text-pretty text-foreground-subtle">
          {project.desc}
          {showRepo && (
            <>
              {' '}
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link relative z-1">
                Source
              </a>
            </>
          )}
        </p>
      </div>
    </li>
  )
}
