import type { Motion } from '../types.js'
import { blink, EASE_SLOW, move, partsOf } from './motion.js'

/** The divider: where it meets the frame's top and bottom strokes, as the two sidebar .svg files draw it. */
const X = 8.6
const TOP = 2.79
const BOTTOM = 21.21
const SEGMENTS = 6
const STEP = (BOTTOM - TOP) / SEGMENTS
const MIDDLE = (TOP + BOTTOM) / 2

const round = (n: number) => String(+n.toFixed(3))
const ys = Array.from({ length: SEGMENTS }, (_, i) => TOP + i * STEP)

/**
 * The transform that puts each divider segment on a curve whose middle sits `bow` units right of the straight line.
 *
 * The divider is a stack of short segments so it can bend. Shearing a segment sideways keeps its stroke width and its
 * flat ends, so the stack stays joined at any size and in every browser. Scaling a bowed path would flatten its stroke,
 * and Safari can't animate the CSS `d` property.
 */
function bendDivider(bow: number): { transform: string; origin: string }[] {
  const offset = (y: number) => bow * (1 - ((y - MIDDLE) / (MIDDLE - TOP)) ** 2)
  return ys.map(y => {
    const slope = (offset(y + STEP) - offset(y)) / STEP
    return { transform: `translateX(${round(offset(y))}px) skewX(${round(Math.atan(slope) * (180 / Math.PI))}deg)`, origin: `${X}px ${round(y)}px` }
  })
}

/** The divider bends the way the sidebar will go, and the chevron leans after it. Both in icon units, right is positive. */
export const nudgeSidebar =
  ({ bow, lean }: { bow: number; lean: number }): Motion['play'] =>
  (svg, { reduced, on }) => {
    if (reduced) return on ? blink(svg) : []
    const [, chevron, ...divider] = partsOf(svg)
    // Slow motion on purpose, 360ms out and 440ms home: this is a pose the pointer rests on, not a click response.
    // Single end keyframes, like the menu: every part starts from wherever it is now.
    const options: KeyframeAnimationOptions = { duration: on ? 360 : 440, easing: EASE_SLOW, fill: 'forwards' }
    return [
      ...bendDivider(on ? bow : 0).map(({ transform, origin }, i) => move(divider[i], [{ transform }], options, origin)),
      move(chevron, [{ transform: `translateX(${on ? lean : 0}px)` }], options),
    ]
  }
