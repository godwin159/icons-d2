import { EASE_IN_OUT, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Trend down ↔ up',
  trigger: 'hold',
  play(svg, { reduced, on }) {
    const [arrow] = partsOf(svg)
    // A metric's needle: it rests pointing down, and hover holds it up. A single end keyframe, so a change mid-turn
    // carries on from the current angle.
    return [move(arrow, [{ transform: `rotate(${on ? -90 : 0}deg)` }], { duration: reduced ? 0 : 800, easing: EASE_IN_OUT, fill: 'forwards' })]
  },
})
