import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { listedTexts } from '@/lib/texts'
import { email, projects } from '@/lib/site'
import { HomeSection } from '@/components/home/home-section'
import { LatestTexts } from '@/components/home/latest-texts'
import { ProjectList } from '@/components/home/project-list'
import { Page } from '@/components/ui/page'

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

const moreClass =
  'mt-4 inline-flex min-h-[44px] items-center text-[15px] text-foreground-subtle transition-colors duration-200 hover:text-foreground'

export default function Home() {
  return (
    <Page>
      <header>
        <div className="flex items-center gap-3.5">
          <span className="relative block size-12 shrink-0">
            <Image
              src="/portrait-black.jpg"
              alt="Black and white portrait of Marko Marinović"
              width={1024}
              height={1024}
              priority
              unoptimized
              sizes="48px"
              className="portrait-light size-full rounded-full object-cover"
            />
            <Image
              src="/portrait-white.jpg"
              alt=""
              aria-hidden="true"
              width={1024}
              height={1024}
              priority
              unoptimized
              sizes="48px"
              className="portrait-dark absolute inset-0 size-full rounded-full object-cover"
            />
          </span>
          <h1 className="text-[17px] font-medium text-foreground">Marko Marinović</h1>
        </div>
        <p className="mt-7 font-serif text-[36px] leading-[1.1] font-medium tracking-[-0.02em] text-balance text-foreground sm:text-[52px] sm:leading-[1.06]">
          {role}
        </p>
        <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-pretty sm:text-[18px]">
          {bio}{' '}
          <Link href="/about" className="link whitespace-nowrap">
            How I got here
          </Link>
        </p>
      </header>

      <HomeSection title="Building">
        <ProjectList projects={projects.filter(({ featured }) => featured)} />
        <Link href="/work" className={moreClass}>
          All work
        </Link>
      </HomeSection>

      <HomeSection title="Writing">
        <LatestTexts texts={listedTexts.slice(0, 5)} />
        <Link href="/texts" className={moreClass}>
          All {listedTexts.length} texts
        </Link>
      </HomeSection>

      <HomeSection title="Contact">
        <p className="font-serif text-[26px] leading-[1.2] font-medium tracking-[-0.015em] text-foreground sm:text-[30px]">
          Tell me what you&apos;re building.
        </p>
        <p className="mt-2 text-[16px] leading-[1.6]">Send me an email, even if it&apos;s just to talk through an idea.</p>
        <a href={`mailto:${email}`} className="link mt-2 inline-flex min-h-[44px] items-center text-[17px]">
          {email}
        </a>
      </HomeSection>
    </Page>
  )
}
