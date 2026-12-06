'use client'

import { useEffect, useRef, useState } from 'react'
import { dots, G, multiples, multiply, ORDER } from '@/lib/toy-curve'
import { WidgetFrame } from '@/components/texts/widgets/frame'
import { ClockGrid, sx, sy } from '@/components/texts/widgets/grid'

type Dot = { x: number; y: number }
const at = (k: number) => multiples[k] as Dot
const fmt = (p: Dot) => `(${p.x}, ${p.y})`

/** The counts double-and-add passes through on the way to k, such as 1, 2, 3, 6, 12, 13, 26, 52, 53. */
function chain(k: number) {
  const counts = [1]
  for (const bit of k.toString(2).slice(1)) {
    counts.push(counts.at(-1)! * 2)
    if (bit === '1') counts.push(counts.at(-1)! + 1)
  }
  return counts
}

const randomKey = () => 2 + Math.floor(Math.random() * (ORDER - 2))

export function KeyGame() {
  const [mode, setMode] = useState<'forward' | 'backward'>('forward')
  const [key, setKey] = useState(53)
  const [secret, setSecret] = useState(53)
  const [tries, setTries] = useState(0)
  const [auto, setAuto] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  const found = tries > 0 && tries === secret
  const tryOnce = () => setTries((t) => (t >= secret ? t : t + 1))

  const running = auto && !found

  useEffect(() => {
    if (!running) return
    timer.current = setInterval(() => setTries((t) => (t >= secret ? t : t + 1)), 140)
    return () => clearInterval(timer.current)
  }, [running, secret])

  const hide = () => {
    setSecret(randomKey())
    setTries(0)
    setAuto(false)
  }

  const counts = chain(key)
  const { steps } = multiply(key)
  const publicKey = at(key)
  const target = at(secret)
  const landed = tries > 0 ? at(tries) : null

  return (
    <WidgetFrame title="Try it: forward is easy, backward is a guessing game" hint="Set a private key and watch the public key appear. Then try to find a hidden key.">
      <fieldset className="mb-4 flex flex-wrap gap-2 border-0 p-0 m-0 min-w-0">
        <legend className="sr-only">Direction</legend>
        <button type="button" className="toy-btn" aria-pressed={mode === 'forward'} onClick={() => setMode('forward')}>
          Private key to public key
        </button>
        <button
          type="button"
          className="toy-btn"
          aria-pressed={mode === 'backward'}
          onClick={() => {
            setMode('backward')
            hide()
          }}
        >
          Find a hidden key
        </button>
      </fieldset>

      <ClockGrid label="The toy curve's dots, with the start dot and a public key marked">
        {dots.map((d) => (
          <circle key={`${d.x},${d.y}`} cx={sx(d.x)} cy={sy(d.y)} r={0.85} fill="var(--foreground-subtle)" opacity={0.6} />
        ))}

        {mode === 'forward' &&
          counts.map((c, i) => {
            if (i === 0) return null
            const p = at(counts[i - 1])
            const q = at(c)
            return (
              <line
                key={`${key}-${i}`}
                x1={sx(p.x)}
                y1={sy(p.y)}
                x2={sx(q.x)}
                y2={sy(q.y)}
                stroke="var(--toy-side)"
                strokeWidth={0.4}
                strokeOpacity={0.8}
                className="toy-draw"
                style={{ ['--len' as string]: Math.hypot(q.x - p.x, q.y - p.y).toFixed(1), animationDelay: `${i * 0.09}s` }}
              />
            )
          })}
        {mode === 'forward' && counts.slice(1, -1).map((c) => <circle key={`c${key}-${c}`} cx={sx(at(c).x)} cy={sy(at(c).y)} r={0.9} fill="var(--toy-side)" />)}

        {mode === 'backward' && landed && !found && (
          <circle key={`l${tries}`} cx={sx(landed.x)} cy={sy(landed.y)} r={1.6} fill="var(--toy-side)" className="toy-pop" />
        )}

        <Label p={G} text="start" />
        {mode === 'forward' ? <Label p={publicKey} text={`public key, ${key} × start`} accent key={`pk${key}`} /> : <Label p={target} text={found ? `found: ${secret} × start` : 'public key'} accent />}
      </ClockGrid>

      {mode === 'forward' ? (
        <>
          <div className="mt-4 flex items-center gap-3">
            <label htmlFor="toy-key" className="shrink-0 text-[14.5px] text-foreground-subtle">
              Private key
            </label>
            <input id="toy-key" type="range" min={2} max={ORDER - 1} value={key} onChange={(e) => setKey(Number(e.target.value))} className="w-full accent-[var(--toy-accent)]" />
            <output htmlFor="toy-key" className="w-8 text-right text-[16px] font-medium tabular-nums text-foreground">
              {key}
            </output>
          </div>
          <p className="toy-out mt-3" aria-live="polite">
            In binary, {key} is <b>{key.toString(2)}</b>. Doubling and adding goes {counts.join(', ')}, so the public key <b>{fmt(publicKey)}</b> takes <b>{steps} steps</b> instead of {Math.max(0, key - 1)}.
          </p>
        </>
      ) : (
        <>
          <p className="toy-out mt-4" aria-live="polite">
            {found ? (
              <>
                Found it: the private key was <b>{secret}</b>, after <b>{tries} tries</b>. On Bitcoin&apos;s curve the same search would take up to about <b>1.16 × 10⁷⁷</b> tries.
              </>
            ) : tries === 0 ? (
              <>
                The public key is <b>{fmt(target)}</b>. Add the start dot one copy at a time until you land on it.
              </>
            ) : (
              <>
                Try <b>{tries}</b> landed on <b>{fmt(landed!)}</b>. {Math.hypot(landed!.x - target.x, landed!.y - target.y) < 18 ? 'Close on screen, but that tells you nothing.' : 'Not it.'}
              </>
            )}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="toy-btn" disabled={found} onClick={tryOnce}>
              Try the next key
            </button>
            <button type="button" className="toy-btn" disabled={found} aria-pressed={running} onClick={() => setAuto(!running)}>
              {running ? 'Pause' : 'Keep trying'}
            </button>
            <button type="button" className="toy-btn" onClick={hide}>
              Hide a new key
            </button>
          </div>
        </>
      )}
    </WidgetFrame>
  )
}

function Label({ p, text, accent = false }: { p: Dot; text: string; accent?: boolean }) {
  const right = p.x < 60
  const color = accent ? 'var(--toy-accent)' : 'var(--foreground)'
  return (
    <g pointerEvents="none">
      <circle cx={sx(p.x)} cy={sy(p.y)} r={accent ? 2 : 1.6} fill={color} className={accent ? 'toy-pop' : undefined} />
      <text x={sx(p.x) + (right ? 3 : -3)} y={sy(p.y) + 1.1} textAnchor={right ? 'start' : 'end'} fontSize={3.4} fontWeight={500} fill={color} stroke="var(--background)" strokeWidth={0.9} paintOrder="stroke">
        {text}
      </text>
    </g>
  )
}
