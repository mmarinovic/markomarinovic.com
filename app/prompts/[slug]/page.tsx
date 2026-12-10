import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPrompt, promptSlug, publishedPrompts } from '@/lib/prompts'
import { formatTextDate } from '@/lib/texts'
import { author, mediaUrl } from '@/lib/site'
import { Page } from '@/components/ui/page'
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
    <Page narrow>
      <article>
        <header className="mb-10">
          <h1 className="font-serif text-[40px] sm:text-[58px] font-medium leading-[1.02] tracking-[-0.025em] text-foreground text-balance">
            {prompt.title}
          </h1>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[14.5px] text-foreground-subtle">
            <span className="text-foreground-muted">{prompt.model}</span>
            <time dateTime={prompt.date} className="tabular-nums">
              {formatTextDate(prompt.date)}
            </time>
          </p>
          <p className="mt-6 font-serif text-[20px] sm:text-[22px] leading-[1.5] text-foreground-muted">
            {prompt.description}
          </p>
        </header>

        {prompt.intro && <Markdown>{prompt.intro}</Markdown>}
        <PromptBox prompt={prompt.prompt} />
        {prompt.notes && <Markdown>{prompt.notes}</Markdown>}

        <div className="mt-11 pt-3 border-t border-border">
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
