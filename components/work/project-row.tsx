import { ArrowUpRight } from 'lucide-react'
import { sourceLabel, type Project } from '@/lib/site'
import { projectIcons } from '@/components/work/project-icons'

export function ProjectRow({ project }: { project: Project }) {
  const Icon = projectIcons[project.icon]
  const showRepo = project.repo && project.repo !== project.href

  return (
    <li className="group relative grid grid-cols-[32px_1fr] gap-x-4 py-5 before:pointer-events-none before:absolute before:-inset-x-3 before:inset-y-1.5 before:-z-10 before:rounded-xl before:transition-colors before:duration-200 has-[a:hover]:before:bg-surface-hover has-[a:focus-visible]:before:bg-surface-hover isolate">
      <span className="mt-1 grid size-8 place-items-center rounded-lg border border-border-strong text-foreground transition-colors duration-200 group-hover:border-terracotta group-hover:text-foreground">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="font-serif text-[23px] sm:text-[26px] leading-[1.15] tracking-[-0.01em] font-medium text-foreground">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-nav-item
              className="outline-none after:absolute after:-inset-x-3 after:inset-y-1.5 after:rounded-xl"
            >
              {project.name}
              <ArrowUpRight
                className="ml-1 inline size-4 align-[2px] text-foreground-subtle opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                aria-hidden="true"
              />
            </a>
          </h2>
          <span className="text-[14px] text-foreground-subtle">{project.tag}</span>
        </div>
        <p className="mt-1.5 text-[16px] sm:text-[17px] leading-[1.55] text-foreground-muted">{project.desc}</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] text-foreground-subtle">
          <span>{sourceLabel(project.href)}</span>
          {project.meta && <span className="tabular-nums">{project.meta}</span>}
          {showRepo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 underline decoration-border-strong underline-offset-4 hover:text-foreground hover:decoration-terracotta"
            >
              Source on GitHub
            </a>
          )}
        </p>
      </div>
    </li>
  )
}
