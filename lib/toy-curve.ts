/**
 * The primer's toy curve: y² = x³ + 7 on a 97-hour clock.
 * It has 78 dots plus the zero point at infinity, 79 points in all,
 * and the start G = (1, 28) reaches every one of them.
 */

export const P = 97
export const ORDER = 79
export type Point = { x: number; y: number } | null

export const mod = (a: number, m = P) => ((a % m) + m) % m

/** a⁻¹ on the clock: the number that times a lands on 1. */
export function inverse(a: number, m = P) {
  let [r0, r1, s0, s1] = [mod(a, m), m, 1, 0]
  while (r1 !== 0) {
    const q = Math.floor(r0 / r1)
    ;[r0, r1] = [r1, r0 - q * r1]
    ;[s0, s1] = [s1, s0 - q * s1]
  }
  return mod(s0, m)
}

export const dots: { x: number; y: number }[] = []
for (let x = 0; x < P; x++) {
  for (let y = 0; y < P; y++) {
    if (mod(y * y) === mod(x * x * x + 7)) dots.push({ x, y })
  }
}

export const same = (a: Point, b: Point) => a === b || (!!a && !!b && a.x === b.x && a.y === b.y)

/** The slope of the line through a and b, or of the touching line when they're the same dot. */
export function slope(a: { x: number; y: number }, b: { x: number; y: number }): number | null {
  if (a.x === b.x && mod(a.y + b.y) === 0) return null
  return same(a, b) ? mod(3 * a.x * a.x * inverse(2 * a.y)) : mod((b.y - a.y) * inverse(b.x - a.x))
}

/** The line-and-flip rule. Also returns the third hit before the flip. */
export function addWithThird(a: Point, b: Point): { sum: Point; third: Point; m: number | null } {
  if (!a) return { sum: b, third: null, m: null }
  if (!b) return { sum: a, third: null, m: null }
  const m = slope(a, b)
  if (m === null) return { sum: null, third: null, m: null }
  const x = mod(m * m - a.x - b.x)
  const third = { x, y: mod(a.y + m * (x - a.x)) }
  return { sum: { x, y: mod(-third.y) }, third, m }
}

export const add = (a: Point, b: Point) => addWithThird(a, b).sum

export const G = { x: 1, y: 28 }

/** k × G by doubling and adding, and how many curve steps that took. */
export function multiply(k: number, point: Point = G): { result: Point; steps: number } {
  const bits = k.toString(2)
  let result: Point = point
  let steps = 0
  for (const bit of bits.slice(1)) {
    result = add(result, result)
    steps++
    if (bit === '1') {
      result = add(result, point)
      steps++
    }
  }
  return { result, steps }
}

/** Every multiple of G, so the k-th entry is k × G (entry 0 is the zero point). */
export const multiples: Point[] = [null]
for (let k = 1; k < ORDER; k++) multiples.push(add(multiples[k - 1], G))
