import { EASE_IN_OUT, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Blink',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    const [lid, pupil] = partsOf(svg)
    const frames = [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.12)', offset: 0.4 }, { transform: 'scaleY(1)' }]
    return [
      move(lid, frames, { duration: 300, easing: EASE_IN_OUT }),
      move(pupil, frames, { duration: 300, easing: EASE_IN_OUT }),
      // After the blink the pupil glances aside and back.
      move(
        pupil,
        [
          { transform: 'translateX(0)' },
          { transform: 'translateX(2.2px)', offset: 0.45 },
          { transform: 'translateX(2.2px)', offset: 0.65 },
          { transform: 'translateX(0)' },
        ],
        { duration: 560, delay: 300, easing: EASE_IN_OUT, composite: 'add' },
      ),
    ]
  },
})
