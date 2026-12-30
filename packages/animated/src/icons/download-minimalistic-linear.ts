import { EASE_OUT, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Download',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    const [tray, arrow] = partsOf(svg)
    return [
      // The arrow drops into the tray and a new one falls in from above.
      move(
        arrow,
        [
          { transform: 'translateY(0)', opacity: 1 },
          { transform: 'translateY(5px)', opacity: 0, offset: 0.34 },
          { transform: 'translateY(-7px)', opacity: 0, offset: 0.35 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        { duration: 600, easing: EASE_OUT },
      ),
      // The tray dips as the arrow lands.
      move(
        tray,
        [
          { transform: 'translateY(0)' },
          { transform: 'translateY(0)', offset: 0.2 },
          { transform: 'translateY(1.2px)', offset: 0.34 },
          { transform: 'translateY(0)', offset: 0.6 },
          { transform: 'translateY(0)' },
        ],
        { duration: 600, easing: EASE_OUT },
      ),
    ]
  },
})
