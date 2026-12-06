'use client'

import { useSyncExternalStore } from 'react'
import { TextRow, type TextRowItem } from '@/components/texts/text-row'

type Item = TextRowItem & { track: string }

const trackChanged = 'texts:track'
const readTrack = () => new URLSearchParams(window.location.search).get('track')
const subscribe = (onChange: () => void) => {
  window.addEventListener(trackChanged, onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    window.removeEventListener(trackChanged, onChange)
    window.removeEventListener('popstate', onChange)
  }
}

function choose(next: string | null) {
  const url = new URL(window.location.href)
  if (next) url.searchParams.set('track', next)
  else url.searchParams.delete('track')
  window.history.replaceState(null, '', url)
  window.dispatchEvent(new Event(trackChanged))
}

const chip = (active: boolean) =>
  `inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-[14.5px] transition-colors duration-200 ${
    active
      ? 'border-foreground bg-foreground text-background'
      : 'border-border-strong text-foreground-muted hover:border-foreground-subtle hover:text-foreground'
}`

type Props = { texts: Item[]; labels: Record<string, string> }

export function TextsIndex({ texts, labels }: Props) {
  const fromUrl = useSyncExternalStore(subscribe, readTrack, () => null)
  const track = fromUrl && fromUrl in labels ? fromUrl : null

  const counts = new Map<string, number>()
  for (const text of texts) counts.set(text.track, (counts.get(text.track) ?? 0) + 1)
  const tracks = Object.keys(labels).filter((t) => counts.has(t))

  const shown = track ? texts.filter((text) => text.track === track) : texts
  const years = new Map<string, Item[]>()
  for (const text of shown) {
    const year = text.date.slice(0, 4)
    years.set(year, [...(years.get(year) ?? []), text])
  }

  return (
    <>
      <fieldset className="mt-10 flex flex-wrap gap-2 border-0 p-0 m-0 min-w-0">
        <legend className="sr-only">Filter by topic</legend>
        <button type="button" aria-pressed={track === null} onClick={() => choose(null)} className={chip(track === null)}>
          All <span className="tabular-nums opacity-60">{texts.length}</span>
        </button>
        {tracks.map((t) => (
          <button key={t} type="button" aria-pressed={track === t} onClick={() => choose(t)} className={chip(track === t)}>
            {labels[t]} <span className="tabular-nums opacity-60">{counts.get(t)}</span>
          </button>
        ))}
      </fieldset>

      {[...years].map(([year, list]) => (
        <section key={year} className="mt-12 grid gap-x-8 sm:grid-cols-[72px_1fr]">
          <h2 className="font-serif text-[22px] leading-[1.6] text-foreground-subtle tabular-nums sm:pt-3">{year}</h2>
          <div className="mt-2 sm:mt-0">
            {list.map((text) => (
              <TextRow key={text.href} item={track === null ? text : { ...text, topic: undefined }} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
