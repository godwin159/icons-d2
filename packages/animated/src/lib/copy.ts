import type { Motion } from '../types.js'
import { blink, EASE_SETTLE, type Leg, move, partsOf, shiftOf, spring, travel } from './motion.js'

/** The front sheet of CopyLinear is the back one moved this far right and down, so moved back it covers it exactly. */
const SHEET_OFFSET = 2.775
/**
 * How much of each end of the back sheet's outline the front one covers, per unit it moves back. The ends are quarter
 * circles that start along the direction of travel, so this stays within a fraction of the stroke the whole way.
 */
const SHEET_COVER = 1.15

/** How far off the original the copy is now: 0 is one sheet, 1 is two. */
const sheetNow = (copy: Element) => 1 + shiftOf(copy) / SHEET_OFFSET

/** Slides CopyLinear's front sheet along that scale. The original never moves. */
function slideSheet(svg: SVGSVGElement, legs: Leg[], options: KeyframeAnimationOptions): Animation[] {
  const [copy, original] = partsOf(svg) as SVGPathElement[]
  const { frames, duration } = travel(sheetNow(copy), legs)
  // A press fades and shrinks these same sheets, and can run at the same time.
  for (const part of [copy, original]) part.getAnimations().filter(a => a.id !== 'press').forEach(a => a.cancel())
  const length = original.getTotalLength()
  return [
    move(copy, frames.map(({ at, ...k }) => ({ ...k, transform: `translate(${(at - 1) * SHEET_OFFSET}px, ${(at - 1) * SHEET_OFFSET}px)` })), { ...options, duration }),
    // Paper hides what is under it, but these sheets are outlines. So the original's two ends draw in as the copy passes
    // over them, and never show through it.
    original.animate(
      frames.map(({ at, ...k }) => {
        const covered = (1 - at) * SHEET_OFFSET * SHEET_COVER
        return { ...k, strokeDasharray: `${length - 2 * covered} ${length}`, strokeDashoffset: -covered }
      }),
      { ...options, duration },
    ),
  ]
}

/** The two copy icons' hover. */
export const leanCopy: Motion['play'] = (svg, { reduced, on }) => {
  const [copy] = partsOf(svg)
  const running = copy.getAnimations()
  if (reduced) return on && !running.length ? blink(svg, copy) : running
  // Hover holds the copy a quarter of the way back to the original it came from. Any further and the two strokes close
  // up into one thick line; here a gap still shows two sheets. Leaving springs the copy off again.
  return on
    ? slideSheet(svg, [{ at: 0.75, ms: 200, easing: EASE_SETTLE }], { fill: 'forwards' })
    : slideSheet(svg, spring(sheetNow(copy), 1), {})
}
