import { email } from '@/lib/site'

export function ContactBox() {
  return (
    <div className="mt-12 rounded-2xl border border-border p-6 sm:p-8">
      <p className="font-serif text-[21px] sm:text-[24px] leading-[1.35] text-foreground">Tell me what you&apos;re building.</p>
      <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.6]">
        Send me an email, even if it&apos;s just to talk through an idea.
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-foreground px-6 text-[16px] font-medium text-background transition-opacity duration-200 hover:opacity-85"
      >
        {email}
      </a>
    </div>
  )
}
