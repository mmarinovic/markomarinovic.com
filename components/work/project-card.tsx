import { ArrowUpRight } from 'lucide-react'
import { sourceLabel, type Project } from '@/lib/site'
import { projectIcons } from '@/components/work/project-icons'

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const Icon = projectIcons[project.icon]

  return (
    <div className="group relative flex h-full flex-col gap-5 rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-hover">
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-xl border border-border-strong bg-background text-foreground transition-colors duration-300 group-hover:border-accent-ink group-hover:text-accent-ink">
          <Icon className="size-5" />
        </span>
        <div className="flex items-center gap-3">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} on GitHub`}
              title="Source on GitHub"
              className="relative z-10 text-foreground-subtle transition-colors duration-300 hover:text-accent-ink"
            >
              <GitHubIcon className="size-4" />
            </a>
          )}
          <ArrowUpRight
            className="size-4 text-foreground-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        </div>
      </div>
      <div>
        <h3 className="text-[16px] font-medium tracking-tight text-foreground">
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:rounded-2xl"
          >
            {project.name}
          </a>
        </h3>
        <p className="mt-1 text-[14px] leading-[1.5] text-foreground-muted">
          {project.desc}
        </p>
      </div>
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-foreground-subtle">
        <span>{project.tag}</span>
        {project.meta && (
          <>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.meta}</span>
          </>
        )}
      </div>
      <div className="mt-auto -mx-5 -mb-5 px-5 py-3 border-t border-border font-mono text-[11.5px] text-foreground-subtle truncate transition-colors duration-300 group-hover:text-accent-ink">
        {sourceLabel(project.href)}
      </div>
    </div>
  )
}
