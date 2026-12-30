import { blink, shiftOf, spring } from '../lib/motion.js'
import { PULSE, PULSE_FRONT, SLIDERS, TURN, WAVE_HEIGHT, WAVE_START, WAVE_TURN, knobsOf, rideWave, slideKnob } from '../lib/tuning.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Equalize',
  trigger: 'hold',
  tolerance: 0.02,
  play(svg, { reduced, on }) {
    const knobs = knobsOf(svg)
    const running = knobs.flatMap(knob => knob.getAnimations())
    if (reduced) return on && !running.length ? knobs.flatMap(knob => blink(svg, knob)) : running
    // A press finishes even if the pointer leaves. It ends at home either way.
    if (running.some(a => a.id === 'press')) return running
    if (!on) return SLIDERS.flatMap(({ home }, i) => slideKnob(svg, i, spring(home + shiftOf(knobs[i]), home), {}))
    // An equalizer with sound going through it: the levels ride a slow wave for as long as the pointer stays. The first
    // turn picks up speed from rest, and the loop takes over where it ends, at the same speed.
    const first = WAVE_TURN + WAVE_START / 2
    const pickUp = (t: number) => (TURN / WAVE_TURN) * (t < WAVE_START ? t ** 2 / (2 * WAVE_START) : t - WAVE_START / 2)
    return SLIDERS.flatMap(({ home }, i) => [
      ...slideKnob(svg, i, rideWave(i, home + shiftOf(knobs[i]), first, pickUp), {}),
      ...slideKnob(svg, i, rideWave(i, home, WAVE_TURN, t => (TURN * t) / WAVE_TURN), { delay: first, iterations: Infinity }, home),
    ])
  },
  press(svg, { reduced }) {
    const knobs = knobsOf(svg)
    const running = knobs.flatMap(knob => knob.getAnimations())
    if (reduced) return running.length ? running : knobs.flatMap(knob => blink(svg, knob))
    // The front of the wave is still going through. Restarting it there would let rapid clicks hold it at the top.
    if (running.some(a => a.id === 'press' && Number(a.currentTime) < PULSE_FRONT)) return running
    // A beat: one strong wave goes down the sliders, fast at first and dying away into the resting frame. At its peak it
    // is half as high again, which takes the knobs exactly to the ends of their tracks.
    const angleAt = (t: number) => TURN * (1 - (1 - t / PULSE) ** 3)
    const heightAt = (angle: number) => WAVE_HEIGHT * (1 + 0.5 * Math.sin(angle / 2) ** 2)
    return SLIDERS.flatMap(({ home }, i) => slideKnob(svg, i, rideWave(i, home + shiftOf(knobs[i]), PULSE, angleAt, heightAt), { id: 'press' }))
  },
})
