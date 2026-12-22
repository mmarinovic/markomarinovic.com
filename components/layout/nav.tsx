'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Portrait } from '@/components/ui/portrait'
import { author, navLinks, socials } from '@/lib/site'

const shrinkDistance = 64
const menuLinks = [{ href: '/', label: 'Home' }, ...navLinks]

const isActive = (pathname: string, href: string) =>
  pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

export function Nav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const close = () => setOpenOn(null)

  useEffect(() => {
    const element = header.current
    if (!isHome || !element) return
    const update = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / shrinkDistance))
      element.style.setProperty('--shrink', String(progress))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      element.style.removeProperty('--shrink')
    }
  }, [isHome])

  useEffect(() => {
    if (!open) return
    const page = document.getElementById('page')
    const wide = window.matchMedia('(min-width: 640px)')
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenOn(null)
      menuButton.current?.focus()
    }
    const onWide = () => wide.matches && setOpenOn(null)
    if (page) page.inert = true
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      if (page) page.inert = false
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header ref={header} className={`site-header ${isHome ? 'site-header-home' : ''}`} data-open={open}>
      <div className="site-header-fade" aria-hidden="true" />

      <div className="site-header-row mx-auto flex h-14 max-w-[688px] items-center justify-between px-5 sm:px-6">
        <Link href="/" onClick={close} aria-current={isHome ? 'page' : undefined} className="site-id min-h-11">
          <Portrait small className="site-id-photo" imageClassName="rounded-full" />
          <span className="block text-[16px] leading-[1.35]">
            <span className="block font-medium text-foreground">{author}</span>
            {isHome && <span className="site-id-role block text-foreground-subtle">Software engineer in fintech</span>}
          </span>
        </Link>

        <nav aria-label="Main" className="-mr-3.5 hidden items-center sm:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center px-2.5 text-[15px] transition-colors duration-200 ${
                  active ? 'text-foreground' : 'text-foreground-subtle hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <ThemeToggle />
        </nav>

        <button
          ref={menuButton}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpenOn(open ? null : pathname)}
          className="menu-button -mr-3 sm:hidden"
        />
      </div>

      <div id="menu" inert={!open} className="menu sm:hidden">
        <nav aria-label="Menu">
          {menuLinks.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? 'page' : undefined}
                className={`menu-item flex min-h-[52px] items-center font-serif text-[34px] leading-none font-medium tracking-[-0.02em] ${
                  active ? 'text-foreground-subtle' : 'text-foreground'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
        <div className="menu-item mt-auto flex items-center gap-6 text-[15px] text-foreground-subtle">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center"
            >
              {social.label}
            </a>
          ))}
          <span className="-mr-3.5 ml-auto">
            <ThemeToggle />
          </span>
        </div>
      </div>
    </header>
  )
}
