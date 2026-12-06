import type { ComponentType } from 'react'
import { ClockPlayground } from '@/components/texts/widgets/clock-playground'
import { CurveAdder } from '@/components/texts/widgets/curve-adder'
import { KeyGame } from '@/components/texts/widgets/key-game'

/**
 * Interactive figures a text can embed with a fenced block:
 *
 *     ```widget
 *     curve-adder
 *     ```
 */
export const widgets: Record<string, ComponentType> = {
  'clock-playground': ClockPlayground,
  'curve-adder': CurveAdder,
  'key-game': KeyGame,
}
