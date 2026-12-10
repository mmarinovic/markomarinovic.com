import type { Metadata } from 'next'
import { publishedPrompts } from '@/lib/prompts'
import { author } from '@/lib/site'
import { Page, PageHeader } from '@/components/ui/page'
import { TextsIndex } from '@/components/texts/texts-index'

const title = `Prompts | ${author}`

const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })

export const metadata: Metadata = {
  title,
  description: 'Prompts I use, ready to copy.',
  alternates: { canonical: '/prompts' },
  openGraph: { title, type: 'website', images: ['/og.jpg'] },
}

export default function Prompts() {
  return (
    <Page>
      <PageHeader title="Prompts">
        <p>Prompts I use, ready to copy.</p>
      </PageHeader>

      <TextsIndex
        texts={publishedPrompts.map((prompt) => ({
          href: prompt.href,
          title: prompt.title,
          date: prompt.date,
          dateLabel: month.format(new Date(`${prompt.date}T00:00:00Z`)),
          topic: prompt.model,
        }))}
      />
    </Page>
  )
}
