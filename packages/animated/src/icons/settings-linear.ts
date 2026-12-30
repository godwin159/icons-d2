import { EASE_IN_OUT, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Turn',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    const [hub, gear] = partsOf(svg)
    return [
      // The gear has six teeth, so a 120° turn ends exactly where it started.
      move(gear, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(120deg)' }], { duration: 640, easing: EASE_IN_OUT }),
      move(hub, [{ transform: 'scale(1)' }, { transform: 'scale(0.8)', offset: 0.5 }, { transform: 'scale(1)' }], { duration: 640, easing: EASE_IN_OUT }),
    ]
  },
})
