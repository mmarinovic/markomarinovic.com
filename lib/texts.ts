import fs from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'
import matter from 'gray-matter'
import { texts } from '@/texts'

export type TextTrack = 'ai' | 'engineering' | 'payments' | 'crypto' | 'personal'

export interface Text {
  title: string
  date: string
  description: string
  href: `/texts/${string}`
  track: TextTrack
  work?: boolean
  draft?: boolean
  image?: `/${string}`
}

export interface Heading {
  id: string
  text: string
}

export const trackOrder: TextTrack[] = ['ai', 'engineering', 'payments', 'crypto', 'personal']

export const trackLabels: Record<TextTrack, string> = {
  ai: 'AI',
  engineering: 'Engineering',
  payments: 'Payments',
  crypto: 'Crypto',
  personal: 'Personal',
}

const isVisible = (text: Text) => !text.draft || process.env.NODE_ENV === 'development'

const publishedAt = (date: string) => {
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export const publishedTexts = texts
  .filter(isVisible)
  .toSorted((a, b) => publishedAt(b.date) - publishedAt(a.date))

export const listedTexts = publishedTexts.filter((text) => !text.work)

export const textSlug = (text: Text) => text.href.slice('/texts/'.length)

const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const dayMonthYear = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthYear = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function parseUtcDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return year && month ? Date.UTC(year, month - 1, day || 1) : null
}

export function formatTextDate(date: string): string {
  const ts = parseUtcDate(date)
  return ts === null ? date : monthYear.format(ts)
}

export function formatDayMonth(date: string): string {
  const ts = parseUtcDate(date)
  return ts === null ? date : dayMonth.format(ts)
}

export function formatFullDate(date: string): string {
  const ts = parseUtcDate(date)
  return ts === null ? date : dayMonthYear.format(ts)
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function extractHeadings(markdown: string): Heading[] {
  const stripped = markdown.replace(/```[\s\S]*?```/g, '')
  const seen = new Map<string, number>()
  const headings: Heading[] = []
  for (const line of stripped.split('\n')) {
    const match = /^##\s+(.+?)\s*$/.exec(line)
    if (!match) continue
    const text = match[1].replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').trim()
    const base = slugifyHeading(text) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    headings.push({ id: count === 0 ? base : `${base}-${count + 1}`, text })
  }
  return headings
}

const asString = (value: unknown) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : value == null ? '' : String(value)

export const getText = cache(async (slug: string) => {
  const entry = publishedTexts.find((text) => textSlug(text) === slug)
  if (!entry) return null
  const file = await fs.readFile(path.join(process.cwd(), 'texts', `${slug}.md`), 'utf8')
  const { data, content } = matter(file)
  return {
    slug,
    title: asString(data.title) || entry.title,
    date: asString(data.date) || entry.date,
    description: asString(data.description) || entry.description,
    externalUrl: asString(data.externalUrl) || undefined,
    track: entry.track,
    label: trackLabels[entry.track],
    image: entry.image,
    body: content,
    headings: extractHeadings(content),
  }
})
