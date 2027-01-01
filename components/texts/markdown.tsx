import type { ReactNode } from 'react'
import Image from 'next/image'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { mediaUrl } from '@/lib/site'
import { slugifyHeading } from '@/lib/texts'
import { CodeBlock } from '@/components/texts/code-block'
import { Handwritten } from '@/components/texts/handwritten'
import { InViewVideo } from '@/components/texts/in-view-video'
import { widgets } from '@/components/texts/widgets'

type HastNode = {
  type: string
  tagName?: string
  value?: string
  properties?: { className?: unknown }
  children?: HastNode[]
}

function fencedBlock(node: HastNode | undefined): { language?: string; text: string } | null {
  const code = node?.children?.[0]
  if (code?.tagName !== 'code') return null
  const classes = code.properties?.className
  const langClass = Array.isArray(classes)
    ? classes.find((c): c is string => typeof c === 'string' && c.startsWith('language-'))
    : undefined
  const text = (code.children ?? []).map((child) => child.value ?? '').join('')
  return { language: langClass?.slice('language-'.length), text }
}

function plainText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(plainText).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    return plainText((node as { props?: { children?: ReactNode } }).props?.children)
  }
  return ''
}

function mediaSource(src: string) {
  return src.startsWith('/images/') ? `${mediaUrl}${src}` : src
}

const components: Components = {
  h1: ({ node, children, ...props }) => <h1 {...props}>{children}</h1>,
  h2: ({ node, children, ...props }) => {
    const id = slugifyHeading(plainText(children)) || 'section'
    return (
      <h2 id={id} tabIndex={-1} {...props}>
        {children}
      </h2>
    )
  },
  h3: ({ node, children, ...props }) => <h3 {...props}>{children}</h3>,
  p: ({ node, children, ...props }) => {
    const parts = (node?.children ?? []).filter(
      (child) => !(child.type === 'text' && !child.value.trim()),
    )
    const [only] = parts
    if (parts.length === 1 && only.type === 'element' && only.tagName === 'img') {
      return <>{children}</>
    }
    return <p {...props}>{children}</p>
  },
  a: ({ node, children, ...props }) => (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  img: ({ src, alt }) => {
    const source = mediaSource(typeof src === 'string' ? src : '')
    const altText = alt ?? ''
    if (/\.(mp4|webm)$/i.test(source)) {
      const poster = source.replace(/(-sound)?\.(mp4|webm)$/i, '.jpg')
      if (/-sound\.(mp4|webm)$/i.test(source)) {
        return (
          <div className="my-10">
            <video
              src={source}
              poster={poster}
              aria-label={altText}
              title={altText}
              controls
              playsInline
              preload="metadata"
              crossOrigin="anonymous"
              className="media-frame"
            >
              <track kind="captions" src={source.replace(/\.(mp4|webm)$/i, '.vtt')} srcLang="en" label="English" />
            </video>
          </div>
        )
      }
      return (
        <div className="my-10">
          <InViewVideo src={source} poster={poster} label={altText} className="media-frame" />
        </div>
      )
    }
    return (
      <div className="my-10">
        <Image src={source} alt={altText} width={0} height={0} unoptimized className="media-frame" />
      </div>
    )
  },
  pre: ({ node, children }) => {
    const block = fencedBlock(node)
    if (block?.language === 'widget') {
      const Widget = widgets[block.text.trim()]
      if (Widget) return <Widget />
    }
    if (block?.language === 'handwritten') {
      return <Handwritten text={block.text.trim()} />
    }
    if (block) {
      return <CodeBlock language={block.language} code={block.text.replace(/\n$/, '')} />
    }
    return (
      <div className="code-block">
        <pre>
          <code>{children}</code>
        </pre>
      </div>
    )
  },
  table: ({ node, children, ...props }) => (
    <div className="tbl">
      <table {...props}>{children}</table>
    </div>
  ),
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
