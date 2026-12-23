import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPrompt, promptSlug, publishedPrompts } from '@/lib/prompts'
import { formatTextDate } from '@/lib/texts'
import { author, mediaUrl } from '@/lib/site'
import { Page, PageTitle } from '@/components/ui/page'
import { Markdown } from '@/components/texts/markdown'
import { PromptBox } from '@/components/prompts/prompt-box'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return publishedPrompts.map((prompt) => ({ slug: promptSlug(prompt) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const prompt = await getPrompt(slug)
  if (!prompt) return {}
  const title = `${prompt.title} prompt | ${author}`
  return {
    title,
    description: prompt.description,
    alternates: { canonical: `/prompts/${slug}` },
    openGraph: { title, description: prompt.description, type: 'article', images: [prompt.image ? `${mediaUrl}${prompt.image}` : '/og.jpg'] },
    twitter: { card: 'summary_large_image' },
  }
}

export default async function PromptPage({ params }: Props) {
  const prompt = await getPrompt((await params).slug)
  if (!prompt) notFound()

  return (
    <Page>
      <article>
        <header className="mb-10">
          <PageTitle>{prompt.title}</PageTitle>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-foreground-subtle">
            <span className="text-foreground-muted">{prompt.model}</span>
            <time dateTime={prompt.date} className="tabular-nums">
              {formatTextDate(prompt.date)}
            </time>
          </p>
          <p className="mt-6 text-[17px] leading-[1.7] text-foreground-muted">
            {prompt.description}
          </p>
        </header>

        {prompt.intro && <Markdown>{prompt.intro}</Markdown>}
        <PromptBox prompt={prompt.prompt} />
        {prompt.notes && <Markdown>{prompt.notes}</Markdown>}

        <div className="mt-12">
          <Link
            href="/prompts"
            className="inline-flex items-center min-h-[44px] text-[15px] text-foreground-subtle transition-colors duration-200 hover:text-foreground"
          >
            All prompts
          </Link>
        </div>
      </article>
    </Page>
  )
}
