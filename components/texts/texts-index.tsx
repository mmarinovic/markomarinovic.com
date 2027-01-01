'use client'

import { useState } from 'react'
import { TextRow, type TextRowItem } from '@/components/texts/text-row'

export interface IndexedText extends TextRowItem {
  track: string
}

export interface TrackFilter {
  id: string
  label: string
  count: number
}

function groupByYear(items: IndexedText[]) {
  const groups = new Map<string, IndexedText[]>()
  for (const item of items) {
    const year = item.date.slice(0, 4)
    const list = groups.get(year)
    if (list) list.push(item)
    else groups.set(year, [item])
  }
  return [...groups]
}

export function TextsIndex({ texts, tracks }: { texts: IndexedText[]; tracks: TrackFilter[] }) {
  const [selected, setSelected] = useState<string>('all')

  const visible = selected === 'all' ? texts : texts.filter((text) => text.track === selected)
  const years = groupByYear(visible)

  return (
    <>
      <div className="g">
        <span />
        <fieldset className="filters border-0 p-0 min-w-0">
          <legend className="sr-only">Filter by topic</legend>
          <button
            type="button"
            aria-pressed={selected === 'all'}
            onClick={() => setSelected('all')}
          >
            All <span>{texts.length}</span>
          </button>
          {tracks.map((track) => (
            <button
              key={track.id}
              type="button"
              aria-pressed={selected === track.id}
              onClick={() => setSelected(track.id)}
            >
              {track.label} <span>{track.count}</span>
            </button>
          ))}
        </fieldset>
      </div>

      {years.map(([year, items]) => (
        <section key={year} className="g yr">
          <h2 className="sec-h">{year}</h2>
          <ol className="rows">
            {items.map((item) => (
              <li key={item.href}>
                <TextRow item={item} showDescription />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  )
}
