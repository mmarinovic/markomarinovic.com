import fs from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { formatTextDate, publishedTexts, textSlug, trackLabels } from '@/lib/texts'

/** The share card for a text: its title in the site's serif, on the dark theme. */

export const dynamicParams = false

export function generateStaticParams() {
  return publishedTexts.map((text) => ({ slug: textSlug(text) }))
}

const asset = (file: string) => fs.readFile(path.join(process.cwd(), 'assets/og', file))

// Catppuccin Mocha, the site's dark theme.
const base = '#1e1e2e'
const text = '#cdd6f4'
const subtle = '#9399b2'
const line = '#45475a'
const peach = '#fab387'
const mauve = '#cba6f7'

function titleSize(title: string) {
  if (title.length <= 18) return 124
  if (title.length <= 32) return 92
  if (title.length <= 56) return 78
  if (title.length <= 84) return 66
  return 56
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = publishedTexts.find((t) => textSlug(t) === slug)
  if (!entry) return new Response('Not found', { status: 404 })

  const [serif, sans, sansMedium, avatar] = await Promise.all([
    asset('newsreader-500.ttf'),
    asset('geist-400.ttf'),
    asset('geist-500.ttf'),
    asset('avatar.png'),
  ])
  const avatarSrc = `data:image/png;base64,${avatar.toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: base, position: 'relative', fontFamily: 'Geist' }}>
        {/* The avatar's purple-to-orange light, low in the corner. */}
        <div
          style={{
            position: 'absolute',
            right: -260,
            bottom: -320,
            width: 820,
            height: 820,
            borderRadius: 820,
            background: 'radial-gradient(circle, rgba(250,179,135,0.30) 0%, rgba(203,166,247,0.16) 42%, rgba(30,30,46,0) 70%)',
          }}
        />

        {/* The timeline's main line, with a commit dot beside the title. */}
        <div style={{ position: 'absolute', left: 88, top: 0, bottom: 0, width: 3, background: `linear-gradient(to bottom, ${mauve}, ${peach})`, opacity: 0.55 }} />
        <div style={{ position: 'absolute', left: 79, top: 112, width: 21, height: 21, borderRadius: 21, background: peach, boxShadow: `0 0 0 8px ${base}, 0 0 28px 6px rgba(250,179,135,0.55)` }} />

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '92px 96px 72px 150px', width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 28, color: peach, fontWeight: 500 }}>{trackLabels[entry.track]}</div>
            <div
              style={{
                display: 'flex',
                marginTop: 22,
                fontFamily: 'Newsreader',
                fontSize: titleSize(entry.title),
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
                color: text,
                maxWidth: 940,
              }}
            >
              {entry.title}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 22, borderTop: `1px solid ${line}`, paddingTop: 30 }}>
            {/* oxlint-disable-next-line nextjs/no-img-element -- satori renders plain img only */}
            <img src={avatarSrc} width={64} height={64} style={{ borderRadius: 16 }} alt="" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontFamily: 'Newsreader', fontSize: 32, color: text }}>Marko Marinović</div>
              <div style={{ display: 'flex', gap: 18, fontSize: 22, color: subtle, marginTop: 2 }}>
                <span>markomarinovic.com</span>
                <span>{formatTextDate(entry.date)}</span>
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
        { name: 'Newsreader', data: serif, weight: 500, style: 'normal' },
        { name: 'Geist', data: sans, weight: 400, style: 'normal' },
        { name: 'Geist', data: sansMedium, weight: 500, style: 'normal' },
      ],
    },
  )
}
