import type { Metadata } from 'next'
import { Page, PageHeader, Section } from '@/components/ui/page'
import { Timeline } from '@/components/about/timeline'
import { author, timeline } from '@/lib/site'

const description = 'How I got here, from Guild Wars and a button that showed an alert to fintech, crypto and AI.'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `About | ${author}`,
  description,
}

export default function About() {
  return (
    <Page>
      <PageHeader title="About">
        <p>Software engineer in fintech and co-founder at Blank. This is how I got here.</p>
      </PageHeader>

      <Section title="Timeline">
        <Timeline entries={timeline} />
      </Section>
    </Page>
  )
}
