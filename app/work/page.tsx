import type { Metadata } from 'next'
import { Page, PageHeader } from '@/components/ui/page'
import { ProjectRow } from '@/components/work/project-row'
import { author, projects } from '@/lib/site'
import { ContactBox } from '@/components/home/contact-box'
import { WorkWithMe } from '@/components/work/work-with-me'

export const metadata: Metadata = {
  alternates: { canonical: '/work' },
  title: `Work | ${author}`,
  description:
    'Companies I work at, products I build, and open source: Blank, Lisk, Cicamica, Totebot, dobartek.hr, tailwindsql and React2AWS.',
}

export default function Work() {
  return (
    <Page>
      <PageHeader title="Things I build.">
        <p>Companies, products and open source.</p>
      </PageHeader>

      <ul className="mt-12 sm:mt-16 divide-y divide-border border-y border-border">
        {projects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </ul>

      <WorkWithMe />

      <ContactBox />
    </Page>
  )
}
