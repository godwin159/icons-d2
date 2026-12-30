import { CHECK_BOB, CHECK_EASE, EASE_OUT, blink, drawOn, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Draw check',
  trigger: 'hover',
  play(svg, { reduced }) {
    if (reduced) return blink(svg)
    const [ring, check] = partsOf(svg)
    return [
      // The ring gives a small press, like the button that confirmed it.
      move(ring, [{ transform: 'scale(1)' }, { transform: 'scale(0.92)', offset: 0.3 }, { transform: 'scale(1)' }], { duration: 420, easing: EASE_OUT }),
      // transitions.dev success check, at icon scale: the tick rotates upright (from 80° → 24°), bobs up from 40px →
      // 3px below with a slight overshoot, sharpens from blur, and its stroke draws on 80ms in.
      move(check, [{ transform: 'rotate(24deg)', opacity: 0 }, { transform: 'rotate(0deg)', opacity: 1 }], { duration: 550, easing: CHECK_EASE, fill: 'backwards' }),
      check.animate([{ translate: '0 3px' }, { translate: '0 0' }], { duration: 450, easing: CHECK_BOB, fill: 'backwards' }),
      check.animate([{ filter: 'blur(1.5px)' }, { filter: 'blur(0)' }], { duration: 500, easing: CHECK_EASE, fill: 'backwards' }),
      drawOn(check, { duration: 550, delay: 80, easing: CHECK_EASE, fill: 'backwards' }),
    ]
  },
})
