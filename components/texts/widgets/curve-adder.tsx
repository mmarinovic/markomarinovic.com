'use client'

import { useState } from 'react'
import { addWithThird, dots, G, multiples, P, same, type Point } from '@/lib/toy-curve'
import { WidgetFrame } from '@/components/texts/widgets/frame'
import { ClockGrid, sx, sy } from '@/components/texts/widgets/grid'

type Dot = { x: number; y: number }

/** The dot nearest a tap, so small screens don't need pixel-perfect aim. */
function nearestDot(x: number, y: number) {
  let best: Dot | null = null
  let bestDistance = 6
  for (const d of dots) {
    const distance = Math.hypot(d.x - x, d.y - y)
    if (distance < bestDistance) [best, bestDistance] = [d, distance]
  }
  return best
}

const randomDot = () => dots[Math.floor(Math.random() * dots.length)]
const fmt = (p: Dot) => `(${p.x}, ${p.y})`
const copiesOf = (p: Point) => multiples.findIndex((q) => same(p, q))

/**
 * The pieces of the real line through `a` with slope `m`, cut where it runs off
 * the grid and moved back onto it, the way the clock wraps it.
 */
function wrappedSegments(a: Dot, m: number) {
  const lo = -0.5
  const hi = P - 0.5
  const yAt = (x: number) => a.y + m * (x - a.x)
  const segments: [number, number, number, number][] = []
  if (m === 0) return [[lo, a.y, hi, a.y] as [number, number, number, number]]
  const [yMin, yMax] = [Math.min(yAt(lo), yAt(hi)), Math.max(yAt(lo), yAt(hi))]
  for (let k = Math.floor((yMin - lo) / P); k <= Math.floor((yMax - lo) / P); k++) {
    const bottom = lo + k * P
    const top = bottom + P
    const xa = a.x + (bottom - a.y) / m
    const xb = a.x + (top - a.y) / m
    const x1 = Math.max(lo, Math.min(xa, xb))
    const x2 = Math.min(hi, Math.max(xa, xb))
    if (x2 - x1 < 1e-6) continue
    segments.push([x1, yAt(x1) - k * P, x2, yAt(x2) - k * P])
  }
  return segments
}

export function CurveAdder() {
  const twoG = multiples[2] as Dot
  const [picked, setPicked] = useState<Dot[]>([G, twoG])
  const [a, b] = picked

  const pick = (d: Dot) => setPicked((cur) => (cur.length === 1 ? [cur[0], d] : [d]))

  const result = a && b ? addWithThird(a, b) : null
  const m = result?.m ?? null
  const signed = m === null ? null : m > P / 2 ? m - P : m
  const third = result?.third as Dot | null
  const sum = result?.sum as Dot | null
  const vertical = !!(a && b && m === null)
  const doubling = !!(a && b && same(a, b))
  const ka = copiesOf(a)
  const kb = b ? copiesOf(b) : -1
  const ks = result ? copiesOf(result.sum) : -1
  const drawKey = a && b ? `${fmt(a)}${fmt(b)}` : 'none'

  return (
    <WidgetFrame title="Try it: add two dots on the clock" hint="Tap two dots. Tap the same dot twice to double it.">
      <ClockGrid label="The 78 dots of y² = x³ + 7 on a 97-hour clock">
        {a && b && signed !== null && (
          <g key={drawKey}>
            {Array.from({ length: P }, (_, x) => (
              <circle key={x} cx={sx(x)} cy={sy((((a.y + m! * (x - a.x)) % P) + P) % P)} r={0.45} fill="var(--toy-side)" opacity={0.75} />
            ))}
            {Math.abs(signed) <= 12 &&
              wrappedSegments(a, signed).map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={sx(x1)}
                  y1={sy(y1)}
                  x2={sx(x2)}
                  y2={sy(y2)}
                  stroke="var(--toy-side)"
                  strokeWidth={0.45}
                  strokeLinecap="round"
                  className="toy-draw"
                  style={{ ['--len' as string]: Math.hypot(x2 - x1, y2 - y1).toFixed(1), animationDelay: `${i * 0.12}s` }}
                />
              ))}
          </g>
        )}
        {vertical && a && <line x1={sx(a.x)} y1={sy(-0.5)} x2={sx(a.x)} y2={sy(P - 0.5)} stroke="var(--toy-side)" strokeWidth={0.45} strokeDasharray="1.5 1" />}

        {third && sum && (
          <g key={`flip-${drawKey}`}>
            <line x1={sx(third.x)} y1={sy(third.y)} x2={sx(sum.x)} y2={sy(sum.y)} stroke="var(--foreground-subtle)" strokeWidth={0.3} strokeDasharray="1 0.8" />
            <circle cx={sx(third.x)} cy={sy(third.y)} r={1.7} fill="none" stroke="var(--toy-side)" strokeWidth={0.4} />
          </g>
        )}

        <rect
          x={0}
          y={0}
          width={P}
          height={P}
          fill="transparent"
          className="cursor-pointer"
          aria-hidden="true"
          onPointerUp={(e) => {
            const svg = e.currentTarget.ownerSVGElement
            const ctm = svg?.getScreenCTM()
            if (!svg || !ctm) return
            const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse())
            const near = nearestDot(pt.x - 0.5, P - 0.5 - pt.y)
            if (near) pick(near)
          }}
        />
        {dots.map((d) => (
          <circle
            key={`${d.x},${d.y}`}
            className="toy-dot"
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an SVG dot can't be a <button>, so it takes the same keys
            role="button"
            tabIndex={0}
            aria-label={`Dot ${fmt(d)}`}
            cx={sx(d.x)}
            cy={sy(d.y)}
            r={0.95}
            fill="var(--foreground-muted)"
            stroke="transparent"
            strokeWidth={2}
            pointerEvents="none"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                pick(d)
              }
            }}
          />
        ))}

        {a && <Marker p={a} label={doubling ? 'P = Q' : 'P'} color="var(--foreground)" />}
        {b && !doubling && <Marker p={b} label="Q" color="var(--foreground)" />}
        {sum && <Marker key={`sum-${drawKey}`} p={sum} label={doubling ? '2P' : 'P + Q'} color="var(--toy-accent)" big />}
      </ClockGrid>

      <p className="toy-out mt-4" aria-live="polite">
        {!b && (
          <>
            P is <b>{fmt(a)}</b>. Now tap a second dot, or tap P again to double it.
          </>
        )}
        {b && vertical && (
          <>
            The line through <b>{fmt(a)}</b> and <b>{fmt(b)}</b> goes straight up and down, so it never hits a third dot. The sum is the zero point, off the grid.
          </>
        )}
        {b && third && sum && (
          <>
            The line {doubling ? <>touching <b>{fmt(a)}</b></> : <>through <b>{fmt(a)}</b> and <b>{fmt(b)}</b></>}
            {Math.abs(signed!) <= 12 ? ' wraps around the edges and' : ' wraps around so many times that only its dots are drawn. It'} hits a third dot,{' '}
            <b>{fmt(third)}</b>. Flipped across the middle, that gives <b>{fmt(sum)}</b>.
            {ka > 0 && kb > 0 && ks > 0 && (
              <>
                {' '}
                Counting from the start dot (1, 28): {ka} + {kb} = <b>{ks}</b> copies
                {ka + kb !== ks ? `, because the count wraps on a 79-hour clock` : ''}.
              </>
            )}
          </>
        )}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="toy-btn" onClick={() => setPicked([G, twoG])}>
          Start dot + its double
        </button>
        <button
          type="button"
          className="toy-btn"
          onClick={() => setPicked([randomDot(), randomDot()])}
        >
          Two random dots
        </button>
      </div>
    </WidgetFrame>
  )
}

function Marker({ p, label, color, big = false }: { p: Dot; label: string; color: string; big?: boolean }) {
  const right = p.x < 80
  return (
    <g pointerEvents="none">
      <circle cx={sx(p.x)} cy={sy(p.y)} r={big ? 2 : 1.6} fill={color} className={big ? 'toy-pop' : undefined} />
      <text
        x={sx(p.x) + (right ? 3 : -3)}
        y={sy(p.y) + 1.1}
        textAnchor={right ? 'start' : 'end'}
        fontSize={3.4}
        fontWeight={500}
        fill={color}
        stroke="var(--background)"
        strokeWidth={0.9}
        paintOrder="stroke"
      >
        {label}
      </text>
    </g>
  )
}
