import { TextRow, type TextRowItem } from '@/components/texts/text-row'
import { Section } from '@/components/ui/page'

export function TextsIndex({ texts }: { texts: TextRowItem[] }) {
  const years = Map.groupBy(texts, (text) => text.date.slice(0, 4))

  return [...years].map(([year, list]) => (
    <Section key={year} title={year}>
      {list.map((text) => (
        <TextRow key={text.href} item={text} />
      ))}
    </Section>
  ))
}
