import type { ReactNode } from 'react'

/** The box around an interactive figure: a short title, one line on what to do, the figure. */
export function WidgetFrame({ title, hint, children }: { title: string; hint: ReactNode; children: ReactNode }) {
  return (
    <figure className="toy not-prose my-10 rounded-2xl border border-border bg-surface p-4 font-sans sm:p-6">
      <figcaption className="mb-4">
        <span className="block text-[17px] font-medium leading-snug text-foreground">{title}</span>
        <span className="mt-1 block text-[14.5px] leading-snug text-foreground-subtle">{hint}</span>
      </figcaption>
      {children}
      <style>{toyCss}</style>
    </figure>
  )
}

/** Small shared styles; kept here so the figures work on any page that renders them. */
const toyCss = `
.toy { --toy-accent: var(--terracotta, #fab387); --toy-side: var(--graph-side, #a78bfa); }
.toy-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--foreground); font-size: 14.5px; transition: background-color .2s, border-color .2s; }
.toy-btn:hover { background: var(--surface-hover); }
.toy-btn[aria-pressed="true"] { background: var(--foreground); color: var(--background); border-color: var(--foreground); }
.toy-btn:disabled { opacity: .45; cursor: default; }
.toy-out { font-size: 15px; line-height: 1.55; color: var(--foreground-muted); min-height: 3.1em; }
.toy-out b { font-weight: 500; color: var(--foreground); font-variant-numeric: tabular-nums; }
.toy-dot { cursor: pointer; outline: none; }
.toy-dot:focus-visible { stroke: var(--foreground); stroke-width: .5; }
@keyframes toy-draw { from { stroke-dashoffset: var(--len, 200); } to { stroke-dashoffset: 0; } }
@keyframes toy-pop { from { r: 0; } }
@media (prefers-reduced-motion: no-preference) {
  .toy-draw { stroke-dasharray: var(--len, 200); animation: toy-draw .7s cubic-bezier(.3,.7,.3,1) both; }
  .toy-pop { animation: toy-pop .45s cubic-bezier(.3,1.6,.5,1) both; }
}
`
