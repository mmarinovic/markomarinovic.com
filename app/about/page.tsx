import type { Metadata } from 'next'
import { Page, Section } from '@/components/ui/page'
import { Portrait } from '@/components/ui/portrait'
import { Timeline } from '@/components/about/timeline'
import { author, timeline } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `About | ${author}`,
  description:
    'Marko Marinović, software engineer from Croatia. Co-founder at Blank and staff engineer at Lisk, working on fintech and AI.',
}

export default function About() {
  return (
    <Page>
      <header className="flex flex-col gap-7 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-12">
        <Portrait className="size-36 sm:size-56" imageClassName="rounded-[28px]" />
        <div>
          <h1 className="font-serif text-[40px] leading-[1.05] font-medium tracking-[-0.025em] text-foreground sm:text-[52px]">
            Hi, I&apos;m Marko.
          </h1>
          <div className="mt-5 max-w-[46ch] space-y-4 text-[17px] leading-[1.6] text-pretty sm:text-[18px]">
            <p>
              I&apos;m a software engineer, co-founder at Blank and staff engineer at Lisk. I&apos;ve been building
              software for 12+ years, most of it in fintech and crypto.
            </p>
            <p>These days I mostly think about AI in fintech. Away from work, I&apos;m a dad of two and I run marathons.</p>
          </div>
        </div>
      </header>

      <Section title="Timeline">
        <Timeline entries={timeline} />
      </Section>
    </Page>
  )
}
