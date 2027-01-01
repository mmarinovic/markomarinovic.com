import type { Metadata } from 'next'
import Image from 'next/image'
import { Timeline } from '@/components/about/timeline'
import { author, projects, socials, timeline } from '@/lib/site'

const [lisk, blank] = projects

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `About | ${author}`,
  description:
    'Marko Marinović, software engineer from Croatia. Co-founder at Blank and staff engineer at Lisk, working on fintech and AI.',
}

export default function About() {
  return (
    <div className="page-view">
      <h1 className="title" tabIndex={-1}>
        Building software for <b>12+</b> years
      </h1>

      <div className="bio">
        <div>
          <p className="lead">
            Software engineer, <span className="nb">co-founder</span> at{' '}
            <a className="ln" href={blank.href} target="_blank" rel="noopener noreferrer">
              {blank.name}
            </a>{' '}
            and staff engineer at{' '}
            <a className="ln" href={lisk.href} target="_blank" rel="noopener noreferrer">
              {lisk.name}
            </a>
            .
          </p>
          <p>These days I mostly think about engineering, programming languages and AI.</p>

          <ul className="contact">
            {socials.map(({ label, href, handle }) => (
              <li key={label}>
                <span>{label}</span>
                <a
                  className="ln"
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                >
                  {handle}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="photo brackets">
          <Image
            src="/portrait-black.jpg"
            alt="Portrait of Marko Marinović"
            width={560}
            height={560}
            priority
          />
        </div>
      </div>

      <section className="sec">
        <h2 className="sec-h">Timeline</h2>
        <Timeline entries={timeline} />
      </section>
    </div>
  )
}
