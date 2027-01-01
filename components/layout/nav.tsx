'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { author, navLinks } from '@/lib/site'

function isCurrent(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function Nav() {
  const pathname = usePathname()

  return (
    <header className="nav">
      <div className="wrap">
        <Link className="id" href="/" aria-label={`${author}, home`}>
          <span className="mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="20" height="20">
              <path
                fill="#FF3B14"
                transform="matrix(0.03363 0 0 -0.03363 0.82966 27.55451)"
                d="M80 710H255.2L451.4 160L647 710H822.2V0H692.2V490L513.2 1.2H388.6L210 490V0H80Z"
              />
            </svg>
          </span>
          <span className="id-n">{author}</span>
        </Link>

        <nav aria-label="Main">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isCurrent(pathname, href) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
