import fs from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'
import { prompts } from '@/prompts'

export interface Prompt {
  title: string
  date: string
  description: string
  href: `/prompts/${string}`
  /** The model the prompt is written for, such as "Nano Banana". */
  model: string
  /** Share image for this prompt; falls back to the site's /og.jpg. */
  image?: `/${string}`
  draft?: boolean
}

const isVisible = (prompt: Prompt) => !prompt.draft || process.env.NODE_ENV === 'development'

export const publishedPrompts = prompts
  .filter(isVisible)
  .toSorted((a, b) => b.date.localeCompare(a.date))

export const promptSlug = (prompt: Prompt) => prompt.href.slice('/prompts/'.length)

/** The first ```prompt block of the file is the prompt; the rest is notes around it. */
const promptBlock = /```prompt\n([\s\S]*?)\n```\n?/

export const getPrompt = cache(async (slug: string) => {
  const entry = publishedPrompts.find((prompt) => promptSlug(prompt) === slug)
  if (!entry) return null
  const file = await fs.readFile(path.join(process.cwd(), 'prompts', `${slug}.md`), 'utf8')
  const match = file.match(promptBlock)
  if (!match?.[1]) throw new Error(`prompts/${slug}.md has no \`\`\`prompt block`)
  const [before = '', after = ''] = file.split(match[0])
  return { ...entry, prompt: match[1], intro: before.trim(), notes: after.trim() }
})
