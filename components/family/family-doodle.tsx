import { CrayonFilter, Strokes } from '@/components/family/crayon'
import { circle, drawFigure, type Stroke } from '@/components/family/figures'

const strokes: Stroke[] = [
  { d: 'M6 252Q110 240 220 250T434 244M20 260Q180 250 420 256', color: 'green', width: 6 },
  {
    d: `${circle(396, 40, 19)}M396 8V0M396 72V82M428 40H438M364 40H354M419 17L426 10M373 63L366 70M419 63L426 70M373 17L366 10`,
    color: 'yellow',
    width: 6,
  },
  ...drawFigure({ member: 'dad', x: 76, y: 250, height: 196, width: 6 }),
  ...drawFigure({ member: 'mum', x: 182, y: 248, height: 176, width: 6 }),
  ...drawFigure({ member: 'girl', x: 284, y: 250, height: 124, width: 6 }),
  ...drawFigure({ member: 'baby', x: 366, y: 250, height: 72, width: 5.5 }),
]

const seeds = [4, 11, 23]

export function FamilyDoodle() {
  return (
    <svg
      viewBox="-4 -8 450 280"
      role="img"
      aria-label="Crayon drawing of Marko's family: dad, mum, a girl and a baby boy under the sun"
      className="mx-auto mt-16 w-full max-w-[440px] sm:mt-20"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {seeds.map((seed) => (
        <g key={seed} className="doodle-frame">
          <CrayonFilter id={`doodle-${seed}`} seed={seed} wobble={7} coverage={3.4} />
          <g filter={`url(#doodle-${seed})`}>
            <Strokes strokes={strokes} />
          </g>
        </g>
      ))}
    </svg>
  )
}
