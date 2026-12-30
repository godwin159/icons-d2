import { EASE_IN_OUT, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Trend up ↔ flat',
  trigger: 'hold',
  play(svg, { reduced, on }) {
    const [arrow] = partsOf(svg)
    // The same needle when a metric levels off: half of Trend's turn, on its timing. Hover holds it flat.
    return [move(arrow, [{ transform: `rotate(${on ? 45 : 0}deg)` }], { duration: reduced ? 0 : 800, easing: EASE_IN_OUT, fill: 'forwards' })]
  },
})
