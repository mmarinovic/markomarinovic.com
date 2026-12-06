import { socials } from '@/lib/site'
import { ShortcutsHint } from '@/components/layout/keyboard-shortcuts'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-[720px] mx-auto px-5 sm:px-6 py-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[14px] text-foreground-subtle">
        <div className="flex flex-wrap items-center gap-x-6">
          <span>© {year} Marko Marinović</span>
          <ShortcutsHint />
        </div>
        <div className="flex gap-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center hover:text-foreground transition-colors duration-200"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
