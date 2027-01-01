import Link from 'next/link'

export interface TextRowItem {
  href: string
  title: string
  description?: string
  date: string
  dateLabel: string
}

export function TextRow({ item, showDescription = false }: { item: TextRowItem; showDescription?: boolean }) {
  return (
    <Link className="row" data-nav-item href={item.href}>
      <span>
        <span className="row-t">{item.title}</span>
        {showDescription && item.description && <span className="row-d">{item.description}</span>}
      </span>
      <time dateTime={item.date}>{item.dateLabel}</time>
    </Link>
  )
}
