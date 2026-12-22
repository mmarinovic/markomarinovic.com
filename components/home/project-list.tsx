import type { Project } from '@/lib/site'

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="-my-3">
      {projects.map((project) => (
        <li key={project.name}>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            data-nav-item
            className="-mx-3 block rounded-lg px-3 py-3 transition-colors duration-200 hover:bg-surface-hover focus-visible:bg-surface-hover"
          >
            <span className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-serif text-[20px] leading-[26px] font-medium tracking-[-0.01em] text-foreground">{project.name}</span>
              <span className="text-[14px] text-foreground-subtle tabular-nums">
                {project.tag}
                {project.meta && `, ${project.meta}`}
              </span>
            </span>
            <span className="mt-1 block text-[16px] leading-[1.55] text-pretty">{project.desc}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
