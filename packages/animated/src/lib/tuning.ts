import type { Part } from '../types.js'
import { type Leg, move, partsOf, shiftOf, travel } from './motion.js'

/** The tracks' ends, and the space Solar leaves on each side of a knob's centre. All from `tuning-4-linear`. */
const START = 5.525
const END = 18.475
const CLEAR = 3.7

/** Each slider's height, and where Solar sets its knob. */
export const SLIDERS = [
  { y: 4.6, home: 13.85 },
  { y: 12, home: 12 },
  { y: 19.4, home: 10.15 },
]

/** As far as a knob can go before the line on that side is used up. */
export const KNOB_MIN = START + CLEAR
export const KNOB_MAX = END - CLEAR

/** Dashes for a track that parts around a knob at `x`: line, space, line. */
export const trackAround = (x: number) => `${+Math.max(0, x - CLEAR - START).toFixed(3)} ${2 * CLEAR} ${(END - START).toFixed(2)}`

/** The stroke that fills a knob: drawn on the hole's own edge, it reaches the centre from there and stays under the ring. */
export const KNOB_FILL = 2.4

/**
 * Slides one of `tuning-4-linear`'s knobs to each `at`, its x in icon units, and the space in the track with it. It sets off
 * from where the knob is now, or with `queuedAt` it waits its turn behind the trip already under way, to start from there.
 */
export function slideKnob(svg: SVGSVGElement, slider: number, legs: Leg[], options: KeyframeAnimationOptions, queuedAt?: number): Animation[] {
  const [track, knob] = partsOf(svg).slice(slider * 2)
  const fill = fillsOf(svg)[slider]
  const knobParts = fill ? [knob, fill] : [knob]
  const { home } = SLIDERS[slider]
  const { frames, duration } = travel(queuedAt ?? home + shiftOf(knob), legs)
  if (queuedAt === undefined) for (const part of [track, ...knobParts]) part.getAnimations().forEach(a => a.cancel())
  const shifts = frames.map(({ at, ...k }) => ({ ...k, transform: `translateX(${at - home}px)` }))
  return [
    ...knobParts.map(part => move(part, shifts, { ...options, duration })),
    track.animate(frames.map(({ at, ...k }) => ({ ...k, strokeDasharray: trackAround(at) })), { ...options, duration }),
  ]
}
/** The knobs' rings, and in `tuning-4-linear` the strokes that fill them. */
export const knobsOf = (svg: SVGSVGElement) => Array.from(svg.querySelectorAll<Part>('circle')).slice(0, SLIDERS.length)
export const fillsOf = (svg: SVGSVGElement) => Array.from(svg.querySelectorAll<Part>('circle')).slice(SLIDERS.length)

/** A new setting for a knob, picked at random but always well away from home: the outer two go inward, the middle one either way. */
export function newSetting(slider: number): number {
  const { home } = SLIDERS[slider]
  const side = Math.sign(12 - home) || (Math.random() < 0.5 ? -1 : 1)
  const room = Math.min(4, side > 0 ? KNOB_MAX - home : home - KNOB_MIN)
  return home + side * (1.85 + Math.random() * (room - 1.85))
}
/** How long the first knob takes to its new setting, in ms, and how much longer each one after it takes. */
export const KNOB_OUT = 300
export const KNOB_LAG = 50

/**
 * Solar's knobs rest 1.85 right of centre, on it, and 1.85 left of it: one still frame of a wave going down the icon, each
 * slider a quarter turn behind the one above. So the wave can run from rest, and after a full turn it is at rest again.
 */
export const WAVE_HEIGHT = 1.85
export const TURN = 2 * Math.PI
export const waveAt = (slider: number, angle: number, height = WAVE_HEIGHT) => 12 + height * Math.sin(angle + ((1 - slider) * Math.PI) / 2)

/** The wave for one slider, sampled every 20ms. A knob that starts off the wave is eased onto it over the first 240ms. */
export function rideWave(slider: number, from: number, ms: number, angleAt: (t: number) => number, heightAt?: (angle: number) => number): Leg[] {
  const off = from - SLIDERS[slider].home
  return Array.from({ length: ms / 20 }, (_, i) => {
    const t = (i + 1) * 20
    const angle = angleAt(t)
    const join = off * (1 + Math.cos(Math.PI * Math.min(1, t / 240))) * 0.5
    return { at: Math.min(KNOB_MAX, Math.max(KNOB_MIN, waveAt(slider, angle, heightAt?.(angle)) + join)), ms: 20, easing: 'linear' }
  })
}
/** Hover: one turn of the wave, and how long it takes to get up to that speed. In ms. */
export const WAVE_TURN = 2400
export const WAVE_START = 400
/** Press: how long the one strong turn takes, and how much of it a new press can't restart. In ms. */
export const PULSE = 900
export const PULSE_FRONT = 260
