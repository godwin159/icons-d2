import { EASE_IN_OUT, blink, move, rootOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Search',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    // The lens looks around in a small loop, then settles.
    const path = [
      [0, 0],
      [-1.6, -1.2],
      [1.4, -1.6],
      [1.2, 1.2],
      [0, 0],
    ]
    return [move(rootOf(svg), path.map(([x, y]) => ({ transform: `translate(${x}px, ${y}px)` })), { duration: 640, easing: EASE_IN_OUT })]
  },
})
