import type { Metadata } from 'next'
import { Page, PageTitle, Section } from '@/components/ui/page'
import { ProjectLink } from '@/components/work/project-mark'
import { FamilyDoodle } from '@/components/family/family-doodle'
import { Timeline } from '@/components/about/timeline'
import { author, projects, timeline } from '@/lib/site'

const [blank, lisk] = projects

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `About | ${author}`,
  description:
    'Marko Marinović, software engineer from Croatia. Co-founder at Blank and staff engineer at Lisk, working on fintech and AI.',
}

export default function About() {
  return (
    <Page>
      <header>
        <PageTitle>Hi, I&apos;m Marko.</PageTitle>
        <div className="mt-4 space-y-4 text-[17px] leading-[1.7]">
          <p>
            I&apos;m a software engineer, co-founder at <ProjectLink project={blank} /> and staff engineer at{' '}
            <ProjectLink project={lisk} />. I&apos;ve been building software for 12+ years.
          </p>
          <p>These days I mostly think about AI in fintech. Away from work, I&apos;m a dad of two and I run marathons.</p>
        </div>
      </header>

      <Section title="Timeline">
        <Timeline entries={timeline} />
      </Section>

      <FamilyDoodle />
    </Page>
  )
}
