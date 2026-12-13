import { AppWindow, Bot, Layers } from 'lucide-react'
import { email, projects } from '@/lib/site'
import { ProjectRow } from '@/components/work/project-row'

const offers = [
  {
    icon: AppWindow,
    title: 'Applications',
    body: 'Web and mobile apps. I can start from an idea or pick up a codebase you already have.',
  },
  {
    icon: Layers,
    title: 'Software architecture',
    body: 'Help deciding how a system should be built, ideally before the expensive decisions are made.',
  },
  {
    icon: Bot,
    title: 'AI in your product',
    body: 'Chatbots, agents and AI features that work with your own data and are safe to put in front of customers.',
  },
]

const built = ['Blank', 'Cicamica', 'Totebot', 'dobartek.hr']

export function WorkWithMe() {
  return (
    <section id="work-with-me" className="mt-20 sm:mt-28 scroll-mt-28">
      <div className="mb-6 border-b border-border pb-3">
        <h2 className="font-serif text-[26px] sm:text-[30px] leading-[1.15] tracking-[-0.015em] font-medium text-foreground">
          Work with me
        </h2>
      </div>

      <p className="max-w-[46ch] font-serif text-[21px] sm:text-[24px] leading-[1.4] tracking-[-0.01em] text-foreground">
        If you need software built, I can probably help.
      </p>

      <ul className="mt-6 divide-y divide-border border-y border-border">
        {offers.map(({ icon: Icon, title, body }) => (
          <li key={title} className="grid grid-cols-[32px_1fr] gap-x-4 py-5">
            <span className="mt-1 grid size-8 place-items-center rounded-lg border border-border-strong text-foreground">
              <Icon className="size-4" />
            </span>
            <div>
              <h3 className="font-serif text-[23px] sm:text-[26px] leading-[1.15] tracking-[-0.01em] font-medium text-foreground">
                {title}
              </h3>
              <p className="mt-1.5 text-[16px] sm:text-[17px] leading-[1.55] text-foreground-muted">{body}</p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 text-[14px] text-foreground-subtle">Things I&apos;ve built</h3>
      <ul className="mt-2 divide-y divide-border border-y border-border">
        {projects
          .filter((project) => built.includes(project.name))
          .map((project) => (
            <ProjectRow key={project.name} project={project} />
          ))}
      </ul>

      <div className="mt-12 rounded-2xl border border-border p-6 sm:p-8">
        <p className="font-serif text-[21px] sm:text-[24px] leading-[1.35] text-foreground">
          Tell me what you&apos;re building.
        </p>
        <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.6]">
          Send me an email, even if it&apos;s just to talk through an idea.
        </p>
        <a
          href={`mailto:${email}`}
          className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-foreground px-6 text-[16px] font-medium text-background transition-opacity duration-200 hover:opacity-85"
        >
          {email}
        </a>
      </div>
    </section>
  )
}
