import type { Metadata } from 'next'
import { ProjectList } from '@/components/work/project-row'
import { author, projects, type Project } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/work' },
  title: `Work | ${author}`,
  description:
    'Companies I work at, products I build, and open source: Blank, Lisk, Cicamica, Totebot, dobartek.hr, tailwindsql, React2AWS and tailwindrs.',
}

const isOpenSource = (project: Project) => project.tag === 'Open source'

export default function Work() {
  return (
    <div className="page-view">
      <h1 className="title" tabIndex={-1}>
        Companies, products and open source
      </h1>

      <section className="g">
        <h2 className="sec-h">Companies and products</h2>
        <ProjectList projects={projects.filter((project) => !isOpenSource(project))} />
      </section>

      <section className="g sec">
        <h2 className="sec-h">Open source</h2>
        <ProjectList projects={projects.filter(isOpenSource)} showSpecs />
      </section>
    </div>
  )
}
