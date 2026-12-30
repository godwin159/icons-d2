import type { Part } from '../types.js'

/**
 * Micro-animations for Solar Linear icons, driven by the Web Animations API on the icon's own parts (its paths and
 * circles, in document order). Nothing is redrawn: each motion moves, scales, rotates or strokes the original shapes,
 * so the artwork stays Solar's (CC BY 4.0, 480 Design) and only the motion is ours. The one exception is the
 * sidebar pair, which Solar lacks (see sidebar.ts).
 *
 * Timing follows emil-design-eng: strong custom ease-out for things arriving, strong ease-in-out for things moving in
 * place, each step eased on its own, nothing past ~650ms (these are decorative, so a little over the 300ms UI rule),
 * and a plain opacity dip under prefers-reduced-motion. The check uses transitions.dev's success-check recipe
 * (10-success-check: stroke draw + rotate + overshooting Y-bob + blur) scaled down to a 24px icon.
 *
 * The arrow-right and arrow-right-up motions run slower than that on purpose: they are meant to be watched.
 */

export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'
export const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)'
/** transitions.dev success check: --check-ease-out / --check-ease-path. */
export const CHECK_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
/** transitions.dev success check: --check-ease-bob, a small overshoot that settles. */
export const CHECK_BOB = 'cubic-bezier(0.34, 1.35, 0.64, 1)'
/** Slow motion meant to be watched (easings.net's sine in-out): an even swing, so the whole duration is seen. */
export const EASE_SLOW = 'cubic-bezier(0.37, 0, 0.63, 1)'
/** Lets go at full speed and stays even (easings.net's sine out), so something flying off is seen before it is gone. */
export const EASE_RELEASE = 'cubic-bezier(0.61, 1, 0.88, 1)'
/** Gathers speed from a standstill (easings.net's quad in), for something wound back that leaves the box. */
export const EASE_LAUNCH = 'cubic-bezier(0.11, 0, 0.5, 0)'
/** Coming home (easings.net's quart out): quick to answer, soft to stop. */
export const EASE_SETTLE = 'cubic-bezier(0.25, 1, 0.5, 1)'

/** The icon's drawable shapes in document order: index 0 is the first <path>/<circle> in the Solar SVG. */
export const partsOf = (svg: SVGSVGElement): Part[] => Array.from(svg.querySelectorAll<Part>('path, circle, rect, line, ellipse'))
/** The group that holds every part (Solar wraps multi-part icons in one <g>), or the svg itself. */
export const rootOf = (svg: SVGSVGElement): Part => svg.querySelector<Part>(':scope > g') ?? svg

/**
 * Animates a part around a point given in the icon's 24×24 coordinates. With more than two keyframes the easing goes
 * on every step (each swing of a bell eases on its own) instead of stretching one curve over the whole motion.
 */
export function move(el: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions, origin = '12px 12px'): Animation {
  const style = (el as SVGElement).style
  style.transformBox = 'view-box'
  style.transformOrigin = origin
  if (keyframes.length <= 2) return el.animate(keyframes, options)
  const { easing = 'linear', ...rest } = options
  return el.animate(
    keyframes.map(k => ({ easing, ...k })),
    rest,
  )
}

/** The reduced-motion stand-in: a short dip in opacity that still confirms the interaction. */
export const blink = (svg: SVGSVGElement, el: Part = rootOf(svg)) => [el.animate([{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }], { duration: 220, easing: 'ease' })]

/** The second shape of a stacked icon (its .svg file adds one): the svg's last direct <g>. */
export const extraOf = (svg: SVGSVGElement): Part => svg.querySelector<Part>(':scope > g:last-of-type')!

/**
 * Moves a hidden shape between its waiting pose and its place. The pose is also its resting style, so a single end
 * keyframe is enough and a click mid-way carries on from wherever the shape is.
 */
export function arrive(el: Part, pose: string, on: boolean, options: KeyframeAnimationOptions): Animation {
  el.style.transform = pose
  return move(el, [{ transform: on ? 'none' : pose }], options)
}

/**
 * Blurs a shape that is turning into another, or brings the one that takes over into focus. It clears evenly, so it is
 * still clearing once the new shape can be seen. Like `arrive`, a click mid-way carries on from the blur it has.
 */
export function soften(el: Part, shown: boolean, reduced: boolean): Animation {
  const options: KeyframeAnimationOptions = { duration: reduced ? 0 : shown ? 340 : 200, easing: shown ? EASE_SLOW : EASE_OUT, fill: 'forwards' }
  // The first time a hidden shape comes in, it starts out blurred.
  if (shown && !el.getAnimations().length && getComputedStyle(el).opacity === '0') el.style.filter = 'blur(1.5px)'
  return el.animate([{ filter: `blur(${shown ? 0 : 1.5}px)` }], options)
}

/** Draws a stroke on from its start, using a normalized path length so no measuring is needed. */
export function drawOn(el: Part, options: KeyframeAnimationOptions): Animation {
  el.setAttribute('pathLength', '1')
  return el.animate(
    [
      { strokeDasharray: '1 1', strokeDashoffset: 1 },
      { strokeDasharray: '1 1', strokeDashoffset: 0 },
    ],
    options,
  )
}

/** One leg of a trip: to `at`, on whatever scale the motion uses, taking `ms`. */
export type Leg = { at: number; ms: number; easing: string }

/**
 * A damped spring from 0 to 1, sampled every 20ms: it gathers speed, passes home by a fifth and settles. At most that is
 * 0.7 of a unit, for the outer knobs, and their tracks have 0.9 to spare.
 */
export const SPRING_MS = 460
export const SPRING = Array.from({ length: SPRING_MS / 20 + 1 }, (_, i) => {
  if (i * 20 === SPRING_MS) return 1
  const damping = 0.45
  const frequency = 23
  const t = (i * 20) / 1000
  const damped = frequency * Math.sqrt(1 - damping ** 2)
  return 1 - Math.exp(-damping * frequency * t) * (Math.cos(damped * t) + ((damping * frequency) / damped) * Math.sin(damped * t))
})
export const spring = (from: number, to: number): Leg[] => SPRING.slice(1).map(s => ({ at: from + (to - from) * s, ms: 20, easing: 'linear' }))

/** How far a part has been moved sideways right now, mid-animation included, so a new trigger never makes it jump. */
export const shiftOf = (part: Element) => new DOMMatrix(getComputedStyle(part).transform).e

/** The keyframe offsets and easings of a trip from `from` through `legs`. */
export function travel(from: number, legs: Leg[]) {
  const duration = legs.reduce((sum, { ms }) => sum + ms, 0)
  let time = 0
  const frames = [{ at: from, ms: 0 }, ...legs].map(({ at, ms }, i) => ({ at, offset: Math.min(1, (time += ms) / duration), easing: legs[i]?.easing ?? 'linear' }))
  return { frames, duration }
}
