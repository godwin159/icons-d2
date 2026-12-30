import { EASE_IN_OUT, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Add ↔ close',
  trigger: 'toggle',
  play(svg, { reduced, on }) {
    const plus = partsOf(svg)[1]
    return [move(plus, [{ transform: `rotate(${on ? 45 : 0}deg)` }], { duration: reduced ? 0 : 260, easing: EASE_IN_OUT, fill: 'forwards' })]
  },
})
