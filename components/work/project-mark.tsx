import type { Project } from '@/lib/site'
import { projectIcons } from '@/components/work/project-icons'

export function ProjectMark({ icon, className = '' }: { icon: Project['icon']; className?: string }) {
  const Icon = projectIcons[icon]

  return (
    <span
      aria-hidden="true"
      className={`inline-grid size-[22px] shrink-0 place-items-center rounded-md bg-surface-hover text-foreground ${className}`}
    >
      <Icon className="size-3" />
    </span>
  )
}

export function ProjectLink({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group font-medium whitespace-nowrap text-foreground"
    >
      <ProjectMark icon={project.icon} className="relative -top-px mr-1.5 align-middle" />
      <span className="underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-border-strong">
        {project.name}
      </span>
    </a>
  )
}
