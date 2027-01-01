import type { Metadata } from 'next'
import { ProjectList } from '@/components/work/project-row'
import { author, projects } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/work' },
  title: `Work | ${author}`,
  description:
    'Companies I work at, products I build, and weekend hacks: Lisk, Blank, Cicamica, Totebot, dobartek.hr, Crayon Castle, tailwindsql, React2AWS, tailwindrs, just-ai and Slopper.',
}

export default function Work() {
  return (
    <div className="page-view">
      <h1 className="title" tabIndex={-1}>
        Companies, products and weekend hacks
      </h1>

      <section className="g">
        <h2 className="sec-h">Companies and products</h2>
        <ProjectList projects={projects.filter((project) => project.kind === 'product')} showDetails />
      </section>

      <section className="g sec">
        <h2 className="sec-h">Weekend hacks</h2>
        <ProjectList projects={projects.filter((project) => project.kind === 'hack')} showDetails />
      </section>
    </div>
  )
}
