import type { TimelineEntry } from '@/lib/site'

/** The curve off the main line and back, for work done on the side. */
function Branch() {
  return (
    <span className="commit-branch" aria-hidden="true">
      <svg className="absolute left-0 top-0" width="26" height="22" viewBox="0 0 26 22" fill="none">
        <path d="M0 0C0 13 24 8 24 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="absolute left-[23px] top-[21px] bottom-[16px] w-[2px] bg-current" />
      <svg className="absolute left-0 bottom-0" width="26" height="17" viewBox="0 0 26 17" fill="none">
        <path d="M24 0C24 10 0 6 0 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="timeline text-[17px] sm:text-[18px] leading-[1.6] text-foreground-muted">
      {entries.map((entry, i) => {
        const head = i === entries.length - 1
        return (
          <li
            key={entry.text}
            className={`commit max-w-[64ch] ${entry.side ? 'commit-side' : ''} ${head ? 'commit-head' : ''}`}
          >
            {entry.side && <Branch />}
            <span className="commit-dot" aria-hidden="true" />
            {entry.text}
            {head && <span className="head-tag">HEAD</span>}
            {entry.side && <span className="sr-only"> (on the side)</span>}
          </li>
        )
      })}
    </ol>
  )
}
