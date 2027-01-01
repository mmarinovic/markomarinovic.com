'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { TimelineEntry } from '@/lib/site'

interface GraphSegment {
  key: string
  index: number
  d: string
}

interface GraphNode {
  index: number
  x: number
  y: number
  side: boolean
  head: boolean
  text: string
  milestone?: string
  milestoneY?: number
  milestoneAnchor?: 'start' | 'middle'
}

const MAIN_Y = 104
const TOP_Y = 56
const BOT_Y = 152
const START_X = 44
const END_X = 835.2

function buildGraph(entries: TimelineEntry[]) {
  const n = entries.length
  const step = n > 1 ? (END_X - START_X) / (n - 1) : 0
  const xAt = (i: number) => START_X + i * step

  const segments: GraphSegment[] = []
  const nodes: GraphNode[] = []
  let branchDir: -1 | 1 = -1

  let i = 0
  while (i < n) {
    const entry = entries[i]
    if (!entry.side) {
      const x = xAt(i)
      const head = i === n - 1
      nodes.push({
        index: i,
        x,
        y: MAIN_Y,
        side: false,
        head,
        text: entry.text,
        milestone: entry.milestone,
        milestoneY: i === 3 ? 86 : 136,
        milestoneAnchor: i === 0 ? 'start' : 'middle',
      })
      if (i > 0 && !entries[i - 1].side) {
        segments.push({
          key: `m-${i}`,
          index: i,
          d: `M${xAt(i - 1)} ${MAIN_Y}H${x}`,
        })
      }
      i += 1
      continue
    }

    const start = i
    while (i < n && entries[i].side) i += 1
    const end = i - 1
    const branchY = branchDir === -1 ? TOP_Y : BOT_Y
    branchDir = branchDir === -1 ? 1 : -1

    const prevMain = start - 1
    const nextMain = i < n ? i : end

    if (prevMain >= 0 && i < n) {
      segments.push({
        key: `skip-${prevMain}-${nextMain}`,
        index: nextMain,
        d: `M${xAt(prevMain)} ${MAIN_Y}H${xAt(nextMain)}`,
      })
    }

    if (prevMain >= 0) {
      const x0 = xAt(prevMain)
      const x1 = xAt(start)
      segments.push({
        key: `bo-${start}`,
        index: start,
        d: `M${x0} ${MAIN_Y}C${x0 + 20} ${MAIN_Y} ${x1 - 20} ${branchY} ${x1} ${branchY}`,
      })
    }

    for (let k = start; k <= end; k++) {
      const x = xAt(k)
      nodes.push({
        index: k,
        x,
        y: branchY,
        side: true,
        head: k === n - 1,
        text: entries[k].text,
        milestone: entries[k].milestone,
        milestoneY: branchY === TOP_Y ? 36 : 172,
        milestoneAnchor: 'middle',
      })
      if (k > start) {
        segments.push({
          key: `bs-${k}`,
          index: k,
          d: `M${xAt(k - 1)} ${branchY}H${x}`,
        })
      }
    }

    if (i < n) {
      const x0 = xAt(end)
      const x1 = xAt(nextMain)
      segments.push({
        key: `bx-${end}`,
        index: nextMain,
        d: `M${x0} ${branchY}C${x0 + 20} ${branchY} ${x1 - 20} ${MAIN_Y} ${x1} ${MAIN_Y}`,
      })
    }
  }

  return { segments, nodes }
}

function VerticalBranch({ openTop, closeBottom }: { openTop: boolean; closeBottom: boolean }) {
  return (
    <span className="br" aria-hidden="true">
      {openTop && (
        <svg className="o" width="28" height="24" viewBox="0 0 28 24">
          <path d="M1 0C1 14 25 8 25 24" />
        </svg>
      )}
      <i style={{ top: openTop ? 24 : 0, bottom: closeBottom ? 24 : 0 }} />
      {closeBottom && (
        <svg className="x" width="28" height="24" viewBox="0 0 28 24">
          <path d="M25 0C25 16 1 10 1 24" />
        </svg>
      )}
    </span>
  )
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const graphRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])

  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const [railFill, setRailFill] = useState(0)

  const { segments, nodes } = useMemo(() => buildGraph(entries), [entries])

  const getScrollRange = useCallback(() => {
    const list = listRef.current
    if (!list) return { top: 72, start: 0, end: 1 }
    const navHeight = window.innerWidth <= 760 ? 64 : 72
    const graphHeight = graphRef.current?.offsetHeight ?? 0
    const top = navHeight + graphHeight
    const box = list.getBoundingClientRect()
    const start = box.top + window.scrollY - top
    const end = Math.max(start + 1, box.bottom + window.scrollY - window.innerHeight)
    return { top, start, end }
  }, [])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const list = listRef.current
      if (!list) return

      const { top, start, end } = getScrollRange()
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)))
      const playheadLine = top + 20 + (window.innerHeight - top - 20) * progress

      let now = 0
      itemRefs.current.forEach((li, index) => {
        if (li && li.getBoundingClientRect().top <= playheadLine) {
          now = index
        }
      })

      setActive(now)
      setRailFill(entries.length > 1 ? Math.max(progress, now / (entries.length - 1)) : 1)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [entries.length, getScrollRange])

  const jumpTo = (index: number) => {
    const li = itemRefs.current[index]
    const list = listRef.current
    if (!li || !list) return
    const { start, end } = getScrollRange()
    const mid = li.offsetTop + li.offsetHeight / 2
    const target = start + (end - start) * (mid / Math.max(1, list.offsetHeight))
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  const displayedIndex = hovered ?? active
  const displayedEntry = entries[displayedIndex]
  const headNode = nodes[nodes.length - 1]

  return (
    <>
      <div className="graph" ref={graphRef}>
        <svg viewBox="0 0 960 176" aria-label="Career commit graph">
          {segments.map((seg) => (
            <path key={`b-${seg.key}`} className="sg-base" d={seg.d} />
          ))}
          {segments.map((seg) => {
            const lit = seg.index <= active
            return (
              <path
                key={`l-${seg.key}`}
                className="sg-lit"
                d={seg.d}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={lit ? 0 : 1}
              />
            )
          })}

          {headNode && <path className="future" d={`M${headNode.x + 20} ${MAIN_Y}H940`} />}

          {nodes.map((node) => {
            const isOn = node.index <= active
            const isNow = node.index === active
            if (node.head) {
              return (
                <g key={node.index}>
                  <circle className="halo" cx={node.x} cy={node.y} r={17} />
                  <circle className="head" cx={node.x} cy={node.y} r={9} />
                  <path className="stem" d={`M${node.x} ${node.y - 17}V${node.y - 38}`} />
                  <rect className="pill" x={node.x - 34} y={node.y - 66} width={68} height={28} />
                  <text className="pill-t" x={node.x} y={node.y - 47}>
                    HEAD
                  </text>
                  <rect
                    className="hit"
                    x={node.x - 17}
                    y={node.y - 24}
                    width={34}
                    height={48}
                    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- SVG hit target cannot be a <button>
                    role="button"
                    tabIndex={0}
                    aria-label={`Jump to commit ${node.index + 1}: ${node.text}`}
                    onClick={() => jumpTo(node.index)}
                    onMouseEnter={() => setHovered(node.index)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(node.index)}
                    onBlur={() => setHovered(null)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        jumpTo(node.index)
                      }
                    }}
                  >
                    <title>{node.text}</title>
                  </rect>
                </g>
              )
            }

            return (
              <g key={node.index}>
                <circle className={`nd-ring ${isNow ? 'now' : ''}`} cx={node.x} cy={node.y} r={7.5} />
                <circle
                  className={`nd ${isOn ? 'on' : ''} ${isNow ? 'now' : ''}`}
                  cx={node.x}
                  cy={node.y}
                  r={5.5}
                />
                <rect
                  className="hit"
                  x={node.x - 17}
                  y={node.y - 24}
                  width={34}
                  height={48}
                  // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- SVG hit target cannot be a <button>
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump to commit ${node.index + 1}: ${node.text}`}
                  onClick={() => jumpTo(node.index)}
                  onMouseEnter={() => setHovered(node.index)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(node.index)}
                  onBlur={() => setHovered(null)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      jumpTo(node.index)
                    }
                  }}
                >
                  <title>{node.text}</title>
                </rect>
              </g>
            )
          })}

          {nodes
            .filter((node) => node.milestone)
            .map((node) => (
              <text
                key={`mk-${node.index}`}
                textAnchor={node.milestoneAnchor ?? 'middle'}
                x={node.index === 0 ? node.x - 6 : node.x}
                y={node.milestoneY ?? 136}
              >
                {node.milestone}
              </text>
            ))}
        </svg>

        {displayedEntry && (
          <div className="graph-status" aria-live="polite">
            <span className="graph-status-idx">
              {String(displayedIndex + 1).padStart(2, '0')}/{String(entries.length).padStart(2, '0')}
            </span>
            <span className="graph-status-text">{displayedEntry.text}</span>
          </div>
        )}
      </div>

      <ol className="commits" ref={listRef}>
        <span className="commits-rail" aria-hidden="true">
          <span className="commits-rail-fill" style={{ transform: `scaleY(${railFill})` }} />
        </span>

        {entries.map((entry, index) => {
          const isLast = index === entries.length - 1
          const isOn = index <= active
          const isNow = index === active
          const prevSide = index > 0 && !!entries[index - 1].side
          const nextSide = index < entries.length - 1 && !!entries[index + 1].side

          const classes = [
            entry.side ? 'side' : '',
            isLast ? 'last' : '',
            isOn ? 'on' : '',
            isNow ? 'now' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <li
              key={entry.text}
              id={`commit-${index}`}
              className={classes}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
            >
              {entry.side && <VerticalBranch openTop={!prevSide} closeBottom={!nextSide} />}
              <span className="dot" aria-hidden="true" />
              <div>
                <p>
                  {entry.text}
                  {isLast && <span className="head-badge">HEAD</span>}
                </p>
                {entry.side && <span className="sub">on the side</span>}
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
