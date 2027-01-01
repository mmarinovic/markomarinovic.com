import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDayMonth, formatFullDate, getText, listedTexts, publishedTexts, textSlug } from '@/lib/texts'
import { author, mediaUrl } from '@/lib/site'
import { ArticleToc } from '@/components/texts/article-toc'
import { Markdown } from '@/components/texts/markdown'
import { TextRow } from '@/components/texts/text-row'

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

function readingMinutes(body: string) {
  const prose = body
    .replace(/```handwritten\n([\s\S]*?)```/g, '$1')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
  const words = prose.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 230))
}

function nextTextFor(slug: string) {
  const index = listedTexts.findIndex((item) => textSlug(item) === slug)
  if (index === -1) return listedTexts[0] ?? null
  return listedTexts[index + 1] ?? listedTexts[0] ?? null
}

export default async function TextPage({ params }: Props) {
  const { slug } = await params
  const text = await getText(slug)
  if (!text) notFound()

  const nextText = nextTextFor(slug)

  return (
    <div className="page-view">
      <article>
        <h1 className="title" tabIndex={-1}>
          {text.title}
        </h1>

        <div className="g">
          <aside>
            <div className="stick">
              <p className="meta">
                <span>{text.label}</span>
                <time dateTime={text.date}>{formatFullDate(text.date)}</time>
                <span>{readingMinutes(text.body)} min read</span>
              </p>
              <ArticleToc headings={text.headings} />
            </div>
          </aside>

          <div>
            <Markdown>{text.body}</Markdown>

            {text.externalUrl && (
              <div className="mt-12">
                <a className="ln" href={text.externalUrl} target="_blank" rel="noopener noreferrer">
                  Read the full writeup
                </a>
              </div>
            )}
          </div>
        </div>
      </article>

      {nextText && textSlug(nextText) !== slug && (
        <section className="g sec keep">
          <div>
            <h2 className="sec-h">Keep reading</h2>
            <Link className="more" href="/texts">
              All {listedTexts.length} texts
            </Link>
          </div>
          <div>
            <TextRow
              item={{
                href: nextText.href,
                title: nextText.title,
                description: nextText.description,
                date: nextText.date,
                dateLabel: formatDayMonth(nextText.date),
              }}
              showDescription
            />
          </div>
        </section>
      )}
    </div>
  )
}
