'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export const openShortcutsEvent = 'shortcuts:open'

const goTo: Record<string, string> = { h: '/', w: '/work', t: '/texts', a: '/about' }

const shortcuts: [keys: string[], action: string][] = [
  [['j', 'k'], 'Next and previous item'],
  [['g', 'h'], 'Go home'],
  [['g', 'w'], 'Go to work'],
  [['g', 't'], 'Go to texts'],
  [['g', 'a'], 'Go to about'],
  [['g', 'g'], 'Go to the top'],
  [['G'], 'Go to the bottom'],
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
  const next =
    items[
      current === -1
        ? direction === 1
          ? 0
          : items.length - 1
        : Math.min(Math.max(current + direction, 0), items.length - 1)
    ]
  next.focus({ preventScroll: true })
  next.scrollIntoView({ block: 'center' })
}

export function KeyboardShortcuts() {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let pending = false
    let timer: ReturnType<typeof setTimeout> | undefined

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return
      if (dialog.current?.open) return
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
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(openShortcutsEvent, open)
      clearTimeout(timer)
    }
  }, [router])

  return (
    <dialog ref={dialog} aria-labelledby="shortcuts-title" closedby="any" className="keys">
      <div className="keys-h">
        <h2 id="shortcuts-title" className="sec-h">
          Keyboard shortcuts
        </h2>
        <form method="dialog">
          <button type="submit">Close</button>
        </form>
      </div>
      <dl>
        {shortcuts.map(([keys, action]) => (
          <div key={action} className="contents">
            <dt>
              {keys.map((k, i) => (
                <kbd key={i}>{k}</kbd>
              ))}
            </dt>
            <dd>{action}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  )
}

export function ShortcutsHint() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(openShortcutsEvent))}>
      Press <kbd>?</kbd> for shortcuts
    </button>
  )
}
