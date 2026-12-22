import type { Metadata } from 'next'
import { Page, PageHeader, Section } from '@/components/ui/page'
import { ProjectList } from '@/components/work/project-row'
import { author, projects, type Project } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/work' },
  title: `Work | ${author}`,
  description:
    'Companies I work at, products I build, and open source: Blank, Lisk, Cicamica, Totebot, dobartek.hr, tailwindsql, TailwindRS and React2AWS.',
}

const isOpenSource = (project: Project) => project.tag === 'Open source'

export default function Work() {
  return (
    <Page>
      <PageHeader title="Work">
        <p>Companies, products and open source.</p>
      </PageHeader>

      <Section title="Companies and products">
        <ProjectList projects={projects.filter((project) => !isOpenSource(project))} />
      </Section>

      <Section title="Open source">
        <ProjectList projects={projects.filter(isOpenSource)} />
      </Section>
    </Page>
  )
}
