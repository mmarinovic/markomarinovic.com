'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export const openShortcutsEvent = 'shortcuts:open'

const goTo: Record<string, string> = { h: '/', w: '/work', t: '/texts', p: '/prompts' }

const shortcuts: [keys: string[], action: string][] = [
  [['j'], 'Next item, or scroll down'],
  [['k'], 'Previous item, or scroll up'],
  [['g', 'g'], 'Go to the top'],
  [['G'], 'Go to the bottom'],
  [['g', 'h'], 'Go home'],
  [['g', 'w'], 'Go to work'],
  [['g', 't'], 'Go to texts'],
  [['g', 'p'], 'Go to prompts'],
  [['?'], 'Show these shortcuts'],
]

function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && !!target.closest('input, textarea, select, [contenteditable="true"]')
}

function navItems() {
  return [...document.querySelectorAll<HTMLElement>('[data-nav-item]')].filter((el) => el.offsetParent !== null)
}

function step(direction: 1 | -1) {
  const items = navItems()
  if (items.length === 0) {
    window.scrollBy({ top: direction * window.innerHeight * 0.2 })
    return
  }
  const current = items.indexOf(document.activeElement as HTMLElement)
  const next = items[current === -1 ? (direction === 1 ? 0 : items.length - 1) : Math.min(Math.max(current + direction, 0), items.length - 1)]
  next.focus()
  next.scrollIntoView({ block: 'nearest' })
}

/** Vim-style keys for people who live in an editor. Press ? to see them. */
export function KeyboardShortcuts() {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let pending = false
    let timer: ReturnType<typeof setTimeout> | undefined

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return
      // Any open modal (shortcuts, an enlarged image) keeps the keys to itself.
      if (document.querySelector('dialog[open]')) return
      const { key } = event

      if (pending) {
        pending = false
        clearTimeout(timer)
        if (key === 'g') window.scrollTo({ top: 0 })
        else if (goTo[key]) router.push(goTo[key])
        else return
        event.preventDefault()
        return
      }

      if (key === 'g') {
        pending = true
        timer = setTimeout(() => (pending = false), 900)
      } else if (key === 'G') {
        window.scrollTo({ top: document.documentElement.scrollHeight })
      } else if (key === 'j' || key === 'k') {
        step(key === 'j' ? 1 : -1)
      } else if (key === '?') {
        dialog.current?.showModal()
      } else {
        return
      }
      event.preventDefault()
    }

    const open = () => dialog.current?.showModal()
    window.addEventListener('keydown', onKey)
    window.addEventListener(openShortcutsEvent, open)
    console.log(
      '%cHi, fellow engineer.%c\nPress ? for keyboard shortcuts. The source is at https://github.com/mmarinovic/markomarinovic.com',
      'font: 600 14px system-ui',
      'font: 13px system-ui',
    )
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(openShortcutsEvent, open)
      clearTimeout(timer)
    }
  }, [router])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="shortcuts-title"
      // Closes on a click outside, as well as on Escape and the Close button.
      closedby="any"
      className="shortcuts m-auto w-[min(92vw,380px)] rounded-2xl border border-border-strong bg-background p-0 text-foreground-muted shadow-2xl"
    >
      <div className="p-6">
        <h2 id="shortcuts-title" className="font-serif text-[24px] font-medium tracking-[-0.01em] text-foreground">
          Keyboard shortcuts
        </h2>
        <p className="mt-1 text-[14px] text-foreground-subtle">The same keys as Vim.</p>
        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 text-[15px]">
          {shortcuts.map(([keys, action]) => (
            <div key={action} className="contents">
              <dt className="flex gap-1">
                {keys.map((k, i) => (
                  <kbd key={i}>{k}</kbd>
                ))}
              </dt>
              <dd>{action}</dd>
            </div>
          ))}
        </dl>
        <form method="dialog" className="mt-6">
          <button
            type="submit"
            className="min-h-[44px] w-full rounded-xl border border-border-strong text-[15px] text-foreground transition-colors duration-200 hover:bg-surface-hover"
          >
            Close
          </button>
        </form>
      </div>
    </dialog>
  )
}

/** A quiet way in for people with a keyboard; hidden on touch screens. */
export function ShortcutsHint() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(openShortcutsEvent))}
      className="hidden min-h-[44px] items-center gap-2 transition-colors duration-200 hover:text-foreground pointer-fine:inline-flex"
    >
      Press <kbd>?</kbd> for shortcuts
    </button>
  )
}
