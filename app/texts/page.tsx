import type { Metadata } from 'next'
import { listedTexts, trackLabels } from '@/lib/texts'
import { author } from '@/lib/site'
import { Page, PageHeader } from '@/components/ui/page'
import { TextsIndex } from '@/components/texts/texts-index'

const title = `Texts | ${author}`

const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })

export const metadata: Metadata = {
  title,
  description:
    'Texts on money systems, AI in production, and the craft of building software - ledgers, reconciliation, payment rails, and what agents cost to run.',
  alternates: { canonical: '/texts' },
  openGraph: { title, type: 'website', images: ['/og.jpg'] },
}

export default function Texts() {
  return (
    <Page>
      <PageHeader title="Texts">
        <p>On money systems, AI in production, and the craft of building software.</p>
      </PageHeader>

      <TextsIndex
        labels={trackLabels}
        texts={listedTexts.map((text) => ({
          href: text.href,
          title: text.title,
          date: text.date,
          dateLabel: month.format(new Date(`${text.date}T00:00:00Z`)),
          topic: trackLabels[text.track],
          track: text.track,
        }))}
      />
    </Page>
  )
}
