import { TextRow, type TextRowItem } from '@/components/texts/text-row'

export function TextsIndex({ texts }: { texts: TextRowItem[] }) {
  const years = new Map<string, TextRowItem[]>()
  for (const text of texts) {
    const year = text.date.slice(0, 4)
    years.set(year, [...(years.get(year) ?? []), text])
  }

  return (
    <>
      {[...years].map(([year, list]) => (
        <section key={year} className="mt-12 grid gap-x-8 sm:grid-cols-[72px_1fr]">
          <h2 className="font-serif text-[22px] leading-[1.6] text-foreground-subtle tabular-nums sm:pt-3">{year}</h2>
          <div className="mt-2 sm:mt-0">
            {list.map((text) => (
              <TextRow key={text.href} item={text} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
