import { author, socials } from '@/lib/site'
import { FamilyRun } from '@/components/family/family-run'
import { ShortcutsHint } from '@/components/layout/keyboard-shortcuts'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mx-auto max-w-[688px] px-5 pb-10 text-[14px] text-foreground-subtle sm:px-6">
      <FamilyRun />
      <div className="flex flex-wrap items-center justify-between gap-x-6">
        <div className="flex flex-wrap items-center gap-x-6">
          <span>
            © {year} {author}
          </span>
          <ShortcutsHint />
        </div>
        <div className="flex gap-5">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-foreground"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
