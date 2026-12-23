import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { notFound } from 'next/navigation'
import { formatTextDate, getText, publishedTexts, textSlug } from '@/lib/texts'
import { author, mediaUrl } from '@/lib/site'
import { Page, PageTitle } from '@/components/ui/page'
import { Markdown } from '@/components/texts/markdown'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return publishedTexts.map((text) => ({ slug: textSlug(text) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const text = await getText(slug)
  if (!text) return {}
  const title = `${text.title} | ${author}`
  return {
    title,
    description: text.description,
    alternates: { canonical: `/texts/${slug}` },
    openGraph: {
      title,
      description: text.description,
      type: 'article',
      authors: [author],
      publishedTime: text.date,
      images: [text.image ? `${mediaUrl}${text.image}` : `/texts/${slug}/og.png`],
    },
    twitter: { card: 'summary_large_image' },
  }
}

const footerLink = 'inline-flex items-center min-h-[44px] text-[15px] transition-colors duration-200'

/** Words in the prose, at a relaxed 230 a minute. Handwritten blocks count, images and code don't. */
function readingMinutes(body: string) {
  const prose = body.replace(/```handwritten\n([\s\S]*?)```/g, '$1').replace(/```[\s\S]*?```/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  const words = prose.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 230))
}

export default async function TextPage({ params }: Props) {
  const text = await getText((await params).slug)
  if (!text) notFound()

  return (
    <Page>
      <article>
        <header className="mb-10 sm:mb-12">
          <PageTitle>{text.title}</PageTitle>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-foreground-subtle">
            <span className="text-foreground-muted">{text.label}</span>
            <time dateTime={text.date} className="tabular-nums">
              {formatTextDate(text.date)}
            </time>
            <span>{readingMinutes(text.body)} min read</span>
          </p>
        </header>

        <Markdown>{text.body}</Markdown>

        {text.externalUrl && (
          <div className="mt-12">
            <a
              href={text.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${footerLink} gap-1.5 text-foreground hover:text-accent-ink`}
            >
              Read the full writeup
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="mt-12">
          <Link href="/texts" className={`${footerLink} text-foreground-subtle hover:text-foreground`}>
            All texts
          </Link>
        </div>
      </article>
    </Page>
  )
}
