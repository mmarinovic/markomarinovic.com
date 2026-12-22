import Link from 'next/link'
import { formatTextDate, type Text } from '@/lib/texts'

const rowClass =
  '-mx-3 rounded-lg px-3 transition-colors duration-200 hover:bg-surface-hover focus-visible:bg-surface-hover'

export function LatestTexts({ texts }: { texts: Text[] }) {
  const [latest, ...rest] = texts

  return (
    <>
      <Link href={latest.href} data-nav-item className={`${rowClass} -mt-3 block py-3`}>
        <span className="block font-serif text-[26px] leading-[1.2] font-medium tracking-[-0.015em] text-balance text-foreground sm:text-[30px]">
          {latest.title}
        </span>
        <span className="mt-2 block text-[16px] leading-[1.6] text-pretty">{latest.description}</span>
        <time dateTime={latest.date} className="mt-2 block text-[14px] text-foreground-subtle">
          {formatTextDate(latest.date)}
        </time>
      </Link>
      <ul className="mt-4">
        {rest.map((text) => (
          <li key={text.href}>
            <Link href={text.href} data-nav-item className={`${rowClass} flex min-h-[44px] items-baseline justify-between gap-5 py-2.5`}>
              <span className="text-[16px] leading-[1.45] text-pretty text-foreground">{text.title}</span>
              <time dateTime={text.date} className="shrink-0 text-[14px] text-foreground-subtle tabular-nums">
                {formatTextDate(text.date)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
