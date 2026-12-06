'use client'

import { useEffect, useState } from 'react'
import { WidgetFrame } from '@/components/texts/widgets/frame'

const isPrime = (n: number) => {
  if (n < 2) return false
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false
  return true
}

/** Hours visited jumping `step` at a time from 0, until the hand is back on 0. */
function walk(size: number, step: number) {
  const hours = [0]
  let h = step % size
  while (h !== 0) {
    hours.push(h)
    h = (h + step) % size
  }
  return hours
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Stepper({ id, label, value, min, max, onChange }: { id: string; label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="w-[86px] text-[14.5px] text-foreground-subtle">
        {label}
      </label>
      <button type="button" className="toy-btn w-10 px-0" aria-label={`Smaller ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        −
      </button>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const v = Number(e.target.value)
          if (Number.isFinite(v)) onChange(Math.min(max, Math.max(min, Math.round(v))))
        }}
        className="h-10 w-14 rounded-lg border border-border-strong bg-background text-center text-[16px] tabular-nums text-foreground"
      />
      <button type="button" className="toy-btn w-10 px-0" aria-label={`Bigger ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}

export function ClockPlayground() {
  const [size, setSize] = useState(12)
  const [step, setStep] = useState(4)
  const jump = Math.min(step, size - 1)
  const hours = walk(size, jump)

  return (
    <WidgetFrame title="Try it: jump around a clock" hint="Pick a clock size and a jump. Prime-sized clocks never get stuck.">
      <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
        <ClockFace key={`${size}-${jump}`} size={size} jump={jump} hours={hours} />

        <div className="flex flex-col gap-3">
          <Stepper id="clock-size" label="Clock size" value={size} min={2} max={30} onChange={setSize} />
          <Stepper id="clock-jump" label="Jump" value={jump} min={1} max={size - 1} onChange={setStep} />
          <div className="flex gap-2">
            <button type="button" className="toy-btn" aria-pressed={size === 12} onClick={() => setSize(12)}>
              12 hours
            </button>
            <button type="button" className="toy-btn" aria-pressed={size === 17} onClick={() => setSize(17)}>
              17 hours
            </button>
          </div>
        </div>
      </div>

    </WidgetFrame>
  )
}

/** The clock face, replaying the jumps one by one. Remounted for each clock and jump. */
function ClockFace({ size, jump, hours }: { size: number; jump: number; hours: number[] }) {
  const [shown, setShown] = useState(1)

  useEffect(() => {
    const total = hours.length
    if (reducedMotion()) {
      const t = setTimeout(() => setShown(total), 0)
      return () => clearTimeout(t)
    }
    const timer = setInterval(() => setShown((n) => Math.min(total, n + 1)), Math.max(70, 1300 / total))
    return () => clearInterval(timer)
  }, [hours.length])

  const r = 40
  const pos = (h: number, rr = r) => {
    const a = (h / size) * Math.PI * 2 - Math.PI / 2
    return [50 + rr * Math.cos(a), 50 + rr * Math.sin(a)] as const
  }
  const visited = new Set(hours.slice(0, shown))
  const done = shown >= hours.length
  const all = hours.length === size

  return (
    <div className="contents">
          <svg viewBox="0 0 100 100" className="mx-auto block w-full max-w-[300px]" role="img" aria-label={`A ${size}-hour clock, jumping ${jump} at a time, visiting ${hours.length} hours`}>
            <circle cx={50} cy={50} r={r} fill="none" stroke="var(--border-strong)" strokeWidth={0.6} />
            {hours.slice(0, shown).map((h, i) => {
              if (i === 0) return null
              const [x1, y1] = pos(hours[i - 1])
              const [x2, y2] = pos(h)
              return <line key={`${size}-${jump}-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--toy-side)" strokeWidth={0.7} strokeOpacity={0.75} />
            })}
            {done && hours.length > 1 && (() => {
              const [x1, y1] = pos(hours[hours.length - 1])
              const [x2, y2] = pos(0)
              return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--toy-side)" strokeWidth={0.7} strokeOpacity={0.75} strokeDasharray="1.5 1.2" />
            })()}
            {Array.from({ length: size }, (_, h) => {
              const [x, y] = pos(h)
              const [lx, ly] = pos(h, r + 6.5)
              const on = visited.has(h)
              return (
                <g key={h}>
                  <circle cx={x} cy={y} r={on ? 2.6 : 1.7} fill={on ? 'var(--toy-accent)' : 'var(--background)'} stroke={on ? 'none' : 'var(--foreground-subtle)'} strokeWidth={0.5} />
                  {size <= 30 && (
                    <text x={lx} y={ly + 1.2} textAnchor="middle" fontSize={size > 20 ? 3 : 3.6} fill={on ? 'var(--foreground)' : 'var(--foreground-subtle)'}>
                      {h}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        <p className="toy-out mt-4 sm:col-span-2 sm:order-last" aria-live="polite">
          {done ? (
            all ? (
              <>
                Reaches <b>all {size} hours</b> before coming back to 0.
                {isPrime(size) ? ` ${size} is prime, so every jump does.` : ' This jump happens to work, but others on this clock get stuck.'}
              </>
            ) : (
              <>
                Stuck on <b>{hours.length} of {size} hours</b> ({hours.join(', ')}), then back to 0. {size} isn&apos;t prime.
              </>
            )
          ) : (
            <>Jumping…</>
          )}
        </p>
    </div>
  )
}
