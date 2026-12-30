import { EASE_IN_OUT, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Ring',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    const [body, clapper] = partsOf(svg)
    return [
      // A damped swing from the hanger at the top.
      move(body, [0, 14, -11, 7, -4, 2, 0].map(d => ({ transform: `rotate(${d}deg)` })), { duration: 620, easing: EASE_IN_OUT }, '12px 2px'),
      // The clapper lags the bell and swings the other way.
      move(clapper, [0, -2.2, 2, -1.2, 0.6, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 620, delay: 50, easing: EASE_IN_OUT }),
    ]
  },
})
