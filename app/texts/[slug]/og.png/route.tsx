import fs from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { formatFullDate, publishedTexts, textSlug, trackLabels } from '@/lib/texts'

export const dynamicParams = false

export function generateStaticParams() {
  return publishedTexts.map((text) => ({ slug: textSlug(text) }))
}

const asset = (file: string) => fs.readFile(path.join(process.cwd(), 'assets/og', file))

const base = '#000000'
const text = '#ffffff'
const muted = '#a9aaae'
const subtle = '#8b8c91'
const line = '#2b2b2b'
const accent = '#ff3b14'

function titleSize(title: string) {
  if (title.length <= 18) return 108
  if (title.length <= 32) return 86
  if (title.length <= 56) return 72
  if (title.length <= 84) return 60
  return 52
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = publishedTexts.find((t) => textSlug(t) === slug)
  if (!entry) return new Response('Not found', { status: 404 })

  const [sans, sansMedium] = await Promise.all([asset('geist-400.ttf'), asset('geist-500.ttf')])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: base,
          position: 'relative',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ position: 'absolute', left: 88, top: 0, bottom: 0, width: 2, background: line }} />
        <div
          style={{
            position: 'absolute',
            left: 79,
            top: 108,
            width: 20,
            height: 20,
            borderRadius: 20,
            background: accent,
            boxShadow: `0 0 0 8px ${base}`,
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '92px 96px 72px 150px',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 26, color: muted, fontWeight: 500 }}>
              {trackLabels[entry.track]}
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 22,
                fontSize: titleSize(entry.title),
                fontWeight: 500,
                lineHeight: 1.05,
                letterSpacing: '-0.035em',
                color: text,
                maxWidth: 940,
              }}
            >
              {entry.title}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              borderTop: `1px solid ${line}`,
              paddingTop: 28,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: base,
                border: `2px solid ${line}`,
                color: accent,
                fontSize: 34,
                fontWeight: 500,
              }}
            >
              M
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: 30, fontWeight: 500, color: text }}>Marko Marinović</div>
              <div style={{ display: 'flex', gap: 18, fontSize: 22, color: subtle, marginTop: 2 }}>
                <span>markomarinovic.com</span>
                <span>{formatFullDate(entry.date)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Geist', data: sans, weight: 400, style: 'normal' },
        { name: 'Geist', data: sansMedium, weight: 500, style: 'normal' },
      ],
    },
  )
}
