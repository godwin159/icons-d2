import { EASE_IN_OUT, blink, move, rootOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Spin',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    // Two arrows: the icon repeats every 180°.
    return [move(rootOf(svg), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(180deg)' }], { duration: 560, easing: EASE_IN_OUT })]
  },
})
