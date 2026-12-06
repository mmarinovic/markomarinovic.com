import Link from 'next/link'

export interface TextRowItem {
  href: string
  title: string
  date: string
  /** The date as shown, such as "Dec 2026". */
  dateLabel: string
  /** The topic, shown on wide screens when given. */
  topic?: string
}

export function TextRow({ item }: { item: TextRowItem }) {
  return (
    <Link
      href={item.href}
      data-nav-item
      className="group -mx-3 flex items-baseline justify-between gap-6 rounded-lg px-3 py-3.5 transition-colors duration-200 hover:bg-surface-hover focus-visible:bg-surface-hover"
    >
      <span className="font-serif text-[19px] sm:text-[21px] leading-[1.3] text-foreground">{item.title}</span>
      <span className="shrink-0 text-right text-[13.5px] leading-[1.4] text-foreground-subtle tabular-nums">
        {item.topic && <span className="hidden sm:inline">{item.topic}, </span>}
        <time dateTime={item.date}>{item.dateLabel}</time>
      </span>
    </Link>
  )
}
