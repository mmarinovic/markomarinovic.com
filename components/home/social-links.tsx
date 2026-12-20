import { Fragment } from 'react'
import { socials } from '@/lib/site'

export function SocialLinks() {
  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-2 text-[15px] text-foreground-subtle">
      {socials.map((s, i) => (
        <Fragment key={s.label}>
          {i > 0 && <span aria-hidden="true">·</span>}
          <a
            href={s.href}
            target={s.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center hover:text-foreground transition-colors duration-200"
          >
            {s.label}
          </a>
        </Fragment>
      ))}
    </p>
  )
}
