import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { StravaLog } from '@/components/about/strava-log'
import { Timeline } from '@/components/about/timeline'
import { author, projects, socials, timeline, xHandle, xUrl } from '@/lib/site'
import { getInitialStravaLog } from '@/lib/strava'

export const revalidate = 3600

const [lisk, blank] = projects

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `About | ${author}`,
  description:
    'Marko Marinović, software engineer. Staff engineer at Lisk and co-founder at Blank, building financial systems, developer tools and AI workflows.',
}

export default async function About() {
  const strava = await getInitialStravaLog()

  return (
    <div className="page-view">
      <div className="about-hero-frame brackets">
        <section className="about-hero">
          <div className="about-hero-top">
            <div>
              <div className="about-kicker">
                <span className="about-kicker-dot" aria-hidden="true" />
                <span>ABOUT</span>
              </div>
              <h1 tabIndex={-1}>
                Building software for <b>12+</b> years
              </h1>
              <p className="lead about-lead">
                I build financial systems, developer tools and AI workflows.
              </p>
              <p className="about-bio">
                Started with an HTML button in high school, studied computing at FESB, and moved through startups,
                exchanges and fintech before co-founding{' '}
                <a className="ln" href={blank.href} target="_blank" rel="noopener noreferrer">
                  {blank.name}
                </a>{' '}
                and joining{' '}
                <a className="ln" href={lisk.href} target="_blank" rel="noopener noreferrer">
                  {lisk.name}
                </a>
                . I post regularly on{' '}
                <a className="ln" href={xUrl} target="_blank" rel="noopener noreferrer">
                  X (@{xHandle})
                </a>{' '}
                about engineering, programming languages, AI workflows and prompts. Off the clock I build weekend hacks
                and train across running, gym and hikes.
              </p>
            </div>

            <div className="about-portrait">
              <Image
                src="/portrait-black.jpg"
                alt="Portrait of Marko Marinović"
                width={560}
                height={560}
                priority
              />
            </div>
          </div>

          <div className="about-specs">
            <div className="about-spec">
              <span className="about-spec-k">Current</span>
              <span className="about-spec-v">Staff eng, Lisk</span>
            </div>
            <div className="about-spec">
              <span className="about-spec-k">Founded</span>
              <span className="about-spec-v">Blank</span>
            </div>
            <div className="about-spec">
              <span className="about-spec-k">Marathon PB</span>
              <span className="about-spec-v mono">
                <Link className="ln" href="/texts/my-2025-marathon">
                  3:19:55
                </Link>
              </span>
            </div>
            <div className="about-spec">
              <span className="about-spec-k">Offline</span>
              <span className="about-spec-v">Training · Dad of 2</span>
            </div>
          </div>

          <div className="about-contacts">
            {socials.map(({ label, href, handle }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              >
                <span>{label}</span>
                {handle}
              </a>
            ))}
            {strava?.profileUrl && (
              <a href={strava.profileUrl} target="_blank" rel="noopener noreferrer">
                <span>Strava</span>
                Athlete profile
              </a>
            )}
          </div>
        </section>
      </div>

      {strava && <StravaLog initial={strava} />}

      <section className="sec">
        <div className="sec-head">
          <h2 className="sec-title">Timeline</h2>
          <span className="sec-meta">{timeline.length} commits</span>
        </div>
        <Timeline entries={timeline} />
      </section>
    </div>
  )
}
