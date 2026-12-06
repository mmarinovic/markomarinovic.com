import type { ReactNode } from 'react'
import { P } from '@/lib/toy-curve'

/** Grid coordinates: x to the right, y upward, one unit per hour of the 97-hour clock. */
export const sx = (x: number) => x + 0.5
export const sy = (y: number) => P - 0.5 - y

/** The 97 by 97 clock grid that the toy curve's dots live on. */
export function ClockGrid({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox={`-5 -2 ${P + 7} ${P + 7}`} aria-label={label} className="mx-auto block w-full max-w-[520px] select-none">
      <rect x={0} y={0} width={P} height={P} rx={1.5} fill="var(--background)" stroke="var(--border)" strokeWidth={0.3} />
      {[0, 24, 48, 72, 96].map((v) => (
        <g key={v} fill="var(--foreground-subtle)" fontSize={2.6} fontFamily="inherit">
          <text x={sx(v)} y={P + 3.6} textAnchor="middle">{v}</text>
          <text x={-1.2} y={sy(v) + 0.9} textAnchor="end">{v}</text>
        </g>
      ))}
      {children}
    </svg>
  )
}
