import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { formatDayMonth, listedTexts } from '@/lib/texts'
import { projects, timeline, xHandle, xUrl } from '@/lib/site'
import { Timeline } from '@/components/home/timeline'
import { TextRow } from '@/components/texts/text-row'
import { ProjectList } from '@/components/work/project-row'

const title = 'Marko Marinović | Software engineer in fintech and AI.'
const role = 'Software engineer in fintech and co-founder at Blank.'
const bio = 'Building software for 12+ years, curious about engineering, programming languages and AI.'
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

const [lisk, blank] = projects

export default function Home() {
  return (
    <div className="page-view home-view">
      <div className="home-hero">
        <div className="stage brackets">
          <Image
            src="/portrait-black.jpg"
            alt="Portrait of Marko Marinović"
            width={860}
            height={860}
            priority
            className="stage-portrait"
          />
          <h1 tabIndex={-1}>
            <span className="sr-only">Marko Marinović</span>
            <span aria-hidden="true">
              <b>M</b>arko
              <br />
              Marinović
            </span>
          </h1>
        </div>

        <div className="intro">
          <p className="lead">
            I&apos;m a co-founder at{' '}
            <a className="ln" href={blank.href} target="_blank" rel="noopener noreferrer">
              {blank.name}
            </a>{' '}
            and a staff engineer at{' '}
            <a className="ln" href={lisk.href} target="_blank" rel="noopener noreferrer">
              {lisk.name}
            </a>
            .
          </p>
          <div>
            <p>{bio}</p>
            <p>
              Best way to reach me is{' '}
              <a className="ln" href={xUrl} target="_blank" rel="noopener noreferrer">
                @{xHandle}
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      <section className="g sec">
        <div>
          <h2 className="sec-h">Building</h2>
          <Link className="more" href="/work">
            All work
          </Link>
        </div>
        <ProjectList projects={projects.slice(0, 4)} />
      </section>

      <section className="g sec">
        <div>
          <h2 className="sec-h">Writing</h2>
          <Link className="more" href="/texts">
            All {listedTexts.length} texts
          </Link>
        </div>
        <ol className="rows">
          {listedTexts.slice(0, 6).map((text) => (
            <li key={text.href}>
              <TextRow
                item={{
                  href: text.href,
                  title: text.title,
                  date: text.date,
                  dateLabel: formatDayMonth(text.date),
                }}
              />
            </li>
          ))}
        </ol>
      </section>

      <section id="timeline" className="sec timeline-sec">
        <div className="timeline-head">
          <h2 className="sec-h">Timeline</h2>
          <span className="timeline-meta">{timeline.length} commits</span>
        </div>
        <Timeline entries={timeline} />
      </section>
    </div>
  )
}
