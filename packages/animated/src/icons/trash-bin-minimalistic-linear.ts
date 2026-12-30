import { EASE_OUT, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Open lid',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    const [handle, lid] = partsOf(svg)
    // The lid hinges on its left end, lifts, and drops back with a small settle.
    const frames = [
      { transform: 'translateY(0) rotate(0deg)' },
      { transform: 'translateY(-2.5px) rotate(-14deg)', offset: 0.4 },
      { transform: 'translateY(0) rotate(2deg)', offset: 0.78 },
      { transform: 'translateY(0) rotate(0deg)' },
    ]
    const options = { duration: 580, easing: EASE_OUT }
    return [move(handle, frames, options, '3.5px 6px'), move(lid, frames, options, '3.5px 6px')]
  },
})
