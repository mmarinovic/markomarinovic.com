import type { Stroke } from '@/components/family/figures'

interface FilterProps {
  id: string
  seed: number
  wobble: number
  coverage: number
}

export function CrayonFilter({ id, seed, wobble, coverage }: FilterProps) {
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={seed} result="wobble" />
      <feDisplacementMap in="SourceGraphic" in2="wobble" scale={wobble} result="line" />
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="9" />
      <feColorMatrix values={`0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 ${coverage}`} />
      <feComposite in="line" operator="in" />
    </filter>
  )
}

export function Strokes({ strokes }: { strokes: Stroke[] }) {
  return strokes.map((stroke, index) => (
    <path key={index} d={stroke.d} stroke={`var(--crayon-${stroke.color})`} strokeWidth={stroke.width} />
  ))
}
