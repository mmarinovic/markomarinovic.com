import type { Metadata } from 'next'
import { formatDayMonth, listedTexts, trackLabels, trackOrder } from '@/lib/texts'
import { author } from '@/lib/site'
import { TextsIndex } from '@/components/texts/texts-index'

const title = `Texts | ${author}`
const description = 'Notes on engineering and building software.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/texts' },
  openGraph: { title, description, type: 'website', images: ['/og.jpg'] },
}

export default function Texts() {
  const counts = new Map<string, number>()
  for (const text of listedTexts) {
    counts.set(text.track, (counts.get(text.track) ?? 0) + 1)
  }

  const tracks = trackOrder
    .map((id) => ({ id, label: trackLabels[id], count: counts.get(id) ?? 0 }))
    .filter((track) => track.count > 0)

  return (
    <div className="page-view">
      <h1 className="title" tabIndex={-1}>
        Notes on engineering and building software
      </h1>

      <TextsIndex
        tracks={tracks}
        texts={listedTexts.map((text) => ({
          href: text.href,
          title: text.title,
          description: text.description,
          date: text.date,
          dateLabel: formatDayMonth(text.date),
          track: text.track,
        }))}
      />
    </div>
  )
}
