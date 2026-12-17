import Image from 'next/image'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { mediaUrl } from '@/lib/site'
import { Handwritten } from '@/components/texts/handwritten'
import { InViewVideo } from '@/components/texts/in-view-video'
import { widgets } from '@/components/texts/widgets'

type HastNode = { type: string; tagName?: string; value?: string; properties?: { className?: unknown }; children?: HastNode[] }

/** The text of a fenced block in the given language, or null for any other block. */
function fencedText(node: HastNode | undefined, language: string) {
  const code = node?.children?.[0]
  const classes = code?.properties?.className
  if (code?.tagName !== 'code' || !Array.isArray(classes) || !classes.includes(`language-${language}`)) return null
  return (code.children ?? []).map((child) => child.value ?? '').join('').trim()
}

function mediaSource(src: string) {
  return src.startsWith('/images/') ? `${mediaUrl}${src}` : src
}

const frame = 'w-full h-auto rounded-xl border border-border'

const components: Components = {
  h1: ({ node, children, ...props }) => (
    <h1 className="font-serif text-[32px] sm:text-[38px] leading-[1.1] font-medium tracking-[-0.02em] mt-[1.6em] mb-[0.5em] text-foreground" {...props}>
      {children}
    </h1>
  ),
  h2: ({ node, children, ...props }) => (
    <h2 className="font-serif text-[27px] sm:text-[32px] leading-[1.15] font-medium tracking-[-0.015em] mt-[1.8em] mb-[0.45em] text-foreground" {...props}>
      {children}
    </h2>
  ),
  h3: ({ node, children, ...props }) => (
    <h3 className="font-serif text-[22px] sm:text-[24px] leading-[1.25] font-medium tracking-[-0.01em] mt-[1.6em] mb-[0.4em] text-foreground" {...props}>
      {children}
    </h3>
  ),
  p: ({ node, children, ...props }) => {
    const parts = (node?.children ?? []).filter(
      (child) => !(child.type === 'text' && !child.value.trim()),
    )
    const [only] = parts
    if (parts.length === 1 && only.type === 'element' && only.tagName === 'img') {
      return <>{children}</>
    }
    return (
      <p className="text-foreground-muted my-[1.1em]" {...props}>
        {children}
      </p>
    )
  },
  a: ({ node, children, ...props }) => (
    <a className="link-prose" {...props} target="_blank" rel="noopener noreferrer">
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
            <video src={source} poster={poster} aria-label={altText} title={altText} controls playsInline preload="metadata" crossOrigin="anonymous" className={frame}>
              <track kind="captions" src={source.replace(/\.(mp4|webm)$/i, '.vtt')} srcLang="en" label="English" />
            </video>
          </div>
        )
      }
      return (
        <div className="my-10">
          <InViewVideo src={source} poster={poster} label={altText} className={frame} />
        </div>
      )
    }
    return (
      <div className="my-10">
        <Image src={source} alt={altText} width={0} height={0} unoptimized className={frame} />
      </div>
    )
  },
  ul: ({ node, ...props }) => (
    <ul className="list-disc text-foreground-muted pl-6 my-[1.05em] space-y-2 marker:text-foreground-subtle" {...props} />
  ),
  ol: ({ node, ...props }) => (
    <ol className="list-decimal text-foreground-muted pl-6 my-[1.05em] space-y-2 marker:text-foreground-subtle" {...props} />
  ),
  li: ({ node, ...props }) => <li className="text-foreground-muted" {...props} />,
  blockquote: ({ node, ...props }) => (
    <blockquote className="border-l-2 border-terracotta italic text-foreground pl-5 my-[1.6em]" {...props} />
  ),
  pre: ({ node, children, ...props }) => {
    const Widget = widgets[fencedText(node, 'widget') ?? '']
    if (Widget) return <Widget />
    const handwriting = fencedText(node, 'handwritten')
    if (handwriting) return <Handwritten text={handwriting} />
    return (
    <div className="code-block my-[1.6em] overflow-hidden rounded-xl bg-code-bg border border-border">
      <pre className="p-4 sm:py-[18px] sm:px-5 overflow-x-auto">
        <code
          className="block font-mono text-[12.5px] sm:text-[13.5px] leading-[1.65] text-code-text whitespace-pre"
          {...props}
        >
          {children}
        </code>
      </pre>
    </div>
    )
  },
  code: ({ node, ...props }) => <code className="code-inline" {...props} />,
  strong: ({ node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
  hr: ({ node, ...props }) => <hr className="border-border my-14" {...props} />,
  table: ({ node, ...props }) => (
    <div className="my-9 overflow-x-auto">
      <table className="w-full font-sans text-[15px] sm:text-[16px] leading-[1.45] border-collapse" {...props} />
    </div>
  ),
  th: ({ node, ...props }) => (
    <th
      className="text-left font-sans text-[13.5px] font-medium text-foreground-subtle py-3 pr-6 last:pr-0 border-b border-border whitespace-nowrap"
      {...props}
    />
  ),
  td: ({ node, ...props }) => (
    <td className="py-3 pr-6 last:pr-0 text-foreground-muted border-b border-border align-top" {...props} />
  ),
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="font-serif text-[19px] leading-[1.65] sm:text-[21px] [&>:first-child]:mt-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
