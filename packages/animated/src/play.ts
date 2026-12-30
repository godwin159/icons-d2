import { ANIMATED_ICONS } from './generated/all.js'
import type { AnimatedIcon, PlayOptions } from './types.js'

const prefersReducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Every animated icon, sorted by id. */
export const MOTIONS: readonly AnimatedIcon[] = ANIMATED_ICONS

/** The id of every animated icon. */
export const MOTION_NAMES: readonly string[] = /*#__PURE__*/ MOTIONS.map(m => m.id)

/** One animated icon by id (`bell-linear`, `arrow-right-linear-nudge`), or undefined. */
export const getMotion = (id: string): AnimatedIcon | undefined => MOTIONS.find(m => m.id === id)

/**
 * Plays an icon's motion on its rendered `<svg>` and returns the running animations, or `[]` when there is no such motion.
 * `reduced` defaults to the user's prefers-reduced-motion setting. `press: true` plays the press of a `hold` icon that
 * has one. Let a hover or press motion finish before starting it again.
 */
export function playMotion(svg: SVGSVGElement, id: string, options: Partial<PlayOptions> & { press?: boolean } = {}): Animation[] {
  const motion = getMotion(id)
  if (!motion) return []
  const reduced = options.reduced ?? prefersReducedMotion()
  if (options.press && motion.press) return motion.press(svg, { reduced })
  return motion.play(svg, { reduced, on: options.on ?? false })
}
