import type { Metadata } from 'next'
import Link from 'next/link'
import { formatTextDate, listedTexts } from '@/lib/texts'
import { projects, xHandle, xUrl } from '@/lib/site'
import { TextRow } from '@/components/texts/text-row'
import { Page, Section } from '@/components/ui/page'
import { ProjectLink } from '@/components/work/project-mark'
import { ProjectList } from '@/components/work/project-row'

const title = 'Marko Marinović | Software engineer in fintech and AI.'
const role = 'Software engineer in fintech and co-founder at Blank.'
const bio = 'Building software for 12+ years, thinking out loud about engineering, AI, and life.'
const description = `${role} ${bio}`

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

const [blank, lisk, cicamica, totebot] = projects

const moreClass = 'inline-flex transition-colors duration-200 hover:text-foreground'

export default function Home() {
  return (
    <Page className="pt-[152px] sm:pt-[176px]">
      <h1 className="sr-only">Marko Marinović, software engineer in fintech</h1>
      <div className="space-y-4 text-[17px] leading-[1.7] text-pretty">
        <p>
          I&apos;m a co-founder at <ProjectLink project={blank} /> and a staff engineer at <ProjectLink project={lisk} />. I
          also help build <ProjectLink project={cicamica} /> and <ProjectLink project={totebot} />.
        </p>
        <p>{bio}</p>
        <p>
          The best way to reach me is on X,{' '}
          <a href={xUrl} target="_blank" rel="noopener noreferrer" className="link">
            @{xHandle}
          </a>
          , even if it&apos;s just to talk through an idea.
        </p>
      </div>

      <Section
        title="Building"
        aside={
          <Link href="/work" className={moreClass}>
            All work
          </Link>
        }
      >
        <ProjectList projects={projects.slice(0, 4)} />
      </Section>

      <Section
        title="Writing"
        aside={
          <Link href="/texts" className={moreClass}>
            All {listedTexts.length} texts
          </Link>
        }
      >
        {listedTexts.slice(0, 6).map((text) => (
          <TextRow
            key={text.href}
            item={{ href: text.href, title: text.title, date: text.date, dateLabel: formatTextDate(text.date) }}
          />
        ))}
      </Section>
    </Page>
  )
}
