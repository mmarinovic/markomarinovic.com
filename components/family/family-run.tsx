'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { CrayonFilter, Strokes } from '@/components/family/crayon'
import { circle, drawFigure, type Stroke } from '@/components/family/figures'

const frameMs = 80
const frames = 95
const startX = -190
const endX = 310
const lineWidth = 3.2
const seeds = [4, 11, 23]

const ground: Stroke[] = [{ d: 'M2 90Q140 86 280 90T558 88', color: 'green', width: 3.5 }]

const stroller: Stroke[] = [
  {
    d: 'M94 58L112 62M110 58Q112 80 130 78H146Q156 74 156 58H110M156 58Q154 40 136 38L134 58',
    color: 'purple',
    width: lineWidth,
  },
  { d: circle(124, 50, 7), color: 'orange', width: lineWidth },
  { d: 'M121 49v.1M126 49v.1M121 53q3 2 5 0', color: 'orange', width: lineWidth * 0.8 },
  { d: circle(120, 84, 5) + circle(148, 84, 5), color: 'blue', width: lineWidth },
]

function runners(frame: number): Stroke[] {
  const moving = frame < frames
  const phase = frame * 0.75
  const place = (offset: number) => ({
    y: moving ? 88 - Math.abs(Math.sin(phase + offset)) * 3 : 88,
    stride: moving ? phase + offset : undefined,
    width: lineWidth,
  })
  return [
    ...drawFigure({ member: 'girl', x: -18, height: 46, ...place(1) }),
    ...drawFigure({ member: 'mum', x: 28, height: 66, ...place(2) }),
    ...drawFigure({ member: 'dad', x: 78, height: 72, ...place(0) }),
    ...stroller,
  ]
}

export function FamilyRun() {
  const pathname = usePathname()
  if (pathname === '/about') return null
  return <Run key={pathname} />
}

function Run() {
  const button = useRef<HTMLButtonElement>(null)
  const [frame, setFrame] = useState(0)
  const [visible, setVisible] = useState(false)
  const finished = frame >= frames

  useEffect(() => {
    if (!button.current) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.6 })
    observer.observe(button.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || finished) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setInterval(() => setFrame((current) => (still ? frames : current + 1)), frameMs)
    return () => clearInterval(timer)
  }, [visible, finished])

  const x = startX + ((endX - startX) * frame) / frames
  const seed = seeds[Math.floor(frame / 2) % seeds.length]

  return (
    <button
      ref={button}
      type="button"
      aria-label="Make the family run again"
      onClick={() => finished && setFrame(0)}
      className="mb-3 block w-full"
    >
      <svg
        viewBox="0 0 560 98"
        aria-hidden="true"
        className="w-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <CrayonFilter id="family-run" seed={seed} wobble={3} coverage={3.9} />
        <g filter="url(#family-run)">
          <Strokes strokes={ground} />
          <g transform={`translate(${x} 0)`}>
            <Strokes strokes={runners(frame)} />
          </g>
        </g>
      </svg>
    </button>
  )
}
