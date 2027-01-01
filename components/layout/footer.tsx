import { author, socials } from '@/lib/site'
import { ShortcutsHint } from '@/components/layout/keyboard-shortcuts'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="wrap foot">
      <div>
        <nav aria-label="Social">
          {socials.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            >
              {label}
            </a>
          ))}
        </nav>
        <ShortcutsHint />
        <span className="copy">
          © {year} {author}
        </span>
      </div>
    </footer>
  )
}
