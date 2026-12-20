import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { formatTextDate, listedTexts, trackLabels } from '@/lib/texts'
import { timeline } from '@/lib/site'
import { Page, Section } from '@/components/ui/page'
import { Timeline } from '@/components/home/timeline'
import { TextRow } from '@/components/texts/text-row'
import { ContactBox } from '@/components/home/contact-box'
import { SocialLinks } from '@/components/home/social-links'

const title = 'Marko Marinović | Software engineer in fintech and AI.'
const description =
  'Software engineer in fintech and founder at Blank. Building software for 12+ years, thinking out loud about engineering, AI, and life.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: '/',
    type: 'website',
    images: ['/og.jpg'],
  },
}

export default function Home() {
  return (
    <Page>
      <header className="flex flex-col-reverse gap-7 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-serif text-[52px] sm:text-[80px] leading-[0.95] tracking-[-0.03em] font-medium text-foreground">
          Marko
          <br />
          Marinović
        </h1>
        <span className="portrait relative block size-24 shrink-0 sm:size-32">
          <Image
            src="/portrait-black.jpg"
            alt="Black and white portrait of Marko Marinović"
            width={1024}
            height={1024}
            priority
            unoptimized
            sizes="128px"
            className="portrait-light size-full rounded-[28px] object-cover"
          />
          <Image
            src="/portrait-white.jpg"
            alt=""
            aria-hidden="true"
            width={1024}
            height={1024}
            priority
            unoptimized
            sizes="128px"
            className="portrait-dark absolute inset-0 size-full rounded-[28px] object-cover"
          />
        </span>
      </header>

      <div className="mt-8 max-w-[52ch]">
        <p className="font-serif text-[23px] sm:text-[27px] leading-[1.35] tracking-[-0.01em] text-foreground">
          {description}
        </p>
        <SocialLinks />
      </div>

      <Section title="Timeline">
        <Timeline entries={timeline} />
      </Section>

      <Section
        title="Latest texts"
        aside={
          <Link
            href="/texts"
            className="text-[14px] text-foreground-subtle hover:text-foreground transition-colors duration-200"
          >
            All texts
          </Link>
        }
      >
        <div>
          {listedTexts.slice(0, 3).map((text) => (
            <TextRow
              key={text.href}
              item={{
                href: text.href,
                title: text.title,
                date: text.date,
                dateLabel: formatTextDate(text.date),
                topic: trackLabels[text.track],
              }}
            />
          ))}
        </div>
      </Section>

      <ContactBox />
    </Page>
  )
}
