export type Crayon = 'blue' | 'pink' | 'purple' | 'orange' | 'green' | 'yellow' | 'brown'

export interface Stroke {
  d: string
  color: Crayon
  width: number
}

type Member = 'dad' | 'mum' | 'girl' | 'baby'

interface Figure {
  member: Member
  x: number
  y: number
  height: number
  width: number
  stride?: number
}

const colors: Record<Member, Crayon> = { dad: 'blue', mum: 'pink', girl: 'purple', baby: 'orange' }
const headSizes: Record<Member, number> = { dad: 0.17, mum: 0.17, girl: 0.23, baby: 0.27 }

export const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

function hair(member: Member, x: number, y: number, r: number, width: number): Stroke {
  switch (member) {
    case 'dad':
      return {
        d: `M${x - r * 0.8} ${y - r * 0.6}l${r * 0.05} ${-r * 0.65}M${x - r * 0.3} ${y - r}v${-r * 0.55}M${x + r * 0.25} ${y - r}l${r * 0.1} ${-r * 0.55}M${x + r * 0.75} ${y - r * 0.65}l${r * 0.25} ${-r * 0.5}`,
        color: 'blue',
        width,
      }
    case 'mum':
      return {
        d: `M${x - r * 0.7} ${y - r * 0.8}Q${x - r * 2} ${y} ${x - r * 1.4} ${y + r * 1.9}M${x + r * 0.7} ${y - r * 0.8}Q${x + r * 1.9} ${y + r * 0.1} ${x + r * 1.3} ${y + r * 1.8}`,
        color: 'brown',
        width: width * 1.3,
      }
    case 'girl':
      return {
        d: `M${x - r} ${y - r * 0.3}q${-r * 0.9} ${-r * 0.5} ${-r * 0.8} ${r * 0.7}M${x + r} ${y - r * 0.3}q${r * 0.9} ${-r * 0.5} ${r * 0.8} ${r * 0.7}`,
        color: 'brown',
        width: width * 1.2,
      }
    case 'baby':
      return { d: `M${x} ${y - r}q${r * 0.6} ${-r * 0.7} ${-r * 0.1} ${-r * 0.6}`, color: 'orange', width }
  }
}

function runningLeg(x: number, hip: number, floor: number, swing: number) {
  const length = floor - hip
  const knee = x + length * 0.65 * swing
  const lifted = swing < 0
  const foot = knee - length * 0.35 * (lifted ? 1.3 : 0.2)
  return `M${x} ${hip}L${knee} ${hip + length * 0.55}L${foot} ${floor - (lifted ? length * 0.3 : 0)}`
}

export function drawFigure({ member, x, y, height, width, stride }: Figure): Stroke[] {
  const color = colors[member]
  const running = stride !== undefined
  const swing = Math.sin(stride ?? 0)
  const dress = member === 'mum' || member === 'girl'
  const r = height * headSizes[member]
  const neck = y - height + 2 * r
  const hip = y - height * 0.32
  const headX = x + (running ? height * 0.05 : 0)
  const headY = neck - r
  const eye = r * 0.36
  const shoulder = neck + (hip - neck) * 0.35
  const arm = height * 0.2
  const legTop = hip + (dress ? height * 0.04 : 0)
  const legGap = dress ? height * 0.07 : 0

  const body = dress
    ? `M${headX} ${neck}L${x - height * 0.17} ${legTop}H${x + height * 0.17}Z`
    : `M${headX} ${neck}L${x} ${hip}`
  const arms = running
    ? [swing, -swing].map((s) => `M${x} ${shoulder}l${arm * s} ${arm * 0.55}l${arm * 0.5} ${-arm * 0.4}`).join('')
    : `M${x - arm * 1.15} ${shoulder + arm * (member === 'dad' ? 0.5 : -0.5)}L${x} ${shoulder}L${x + arm * 1.15} ${shoulder + arm * (member === 'mum' ? 0.5 : -0.4)}`
  const legs = running
    ? runningLeg(x, legTop, y, swing) + runningLeg(x, legTop, y, -swing)
    : `M${x - legGap} ${legTop}L${x - height * 0.1} ${y}h${-height * 0.05}M${x + legGap} ${legTop}L${x + height * 0.1} ${y}h${height * 0.05}`

  return [
    { d: circle(headX, headY, r), color, width },
    { d: `M${headX - eye} ${headY - r * 0.15}v.1M${headX + eye} ${headY - r * 0.15}v.1`, color, width: width * 1.25 },
    {
      d: `M${headX - r * 0.5} ${headY + r * 0.28}Q${headX} ${headY + r * 0.85} ${headX + r * 0.5} ${headY + r * 0.28}`,
      color,
      width: width * 0.85,
    },
    hair(member, headX, headY, r, width),
    { d: body + arms + legs, color, width },
  ]
}
