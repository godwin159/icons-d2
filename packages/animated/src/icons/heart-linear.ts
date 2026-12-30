import { EASE_OUT, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Beat',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    const [heart] = partsOf(svg)
    return [
      move(
        heart,
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.16)', offset: 0.18 },
          { transform: 'scale(0.96)', offset: 0.38 },
          { transform: 'scale(1.08)', offset: 0.56 },
          { transform: 'scale(1)' },
        ],
        { duration: 560, easing: EASE_OUT },
        '12px 13px',
      ),
    ]
  },
})
