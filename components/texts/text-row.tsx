import Link from 'next/link'

export interface TextRowItem {
  href: string
  title: string
  date: string
  dateLabel: string
  topic?: string
}

export function TextRow({ item }: { item: TextRowItem }) {
  return (
    <Link
      href={item.href}
      data-nav-item
      className="-mx-3 flex min-h-11 items-baseline justify-between gap-6 rounded-xl px-3 py-2.5 leading-6 transition-colors duration-200 hover:bg-surface focus-visible:bg-surface"
    >
      <span className="text-[16px] text-pretty text-foreground">{item.title}</span>
      <span className="shrink-0 text-[14px] text-foreground-subtle tabular-nums">
        {item.topic && <span className="hidden sm:inline">{item.topic}, </span>}
        <time dateTime={item.date}>{item.dateLabel}</time>
      </span>
    </Link>
  )
}
