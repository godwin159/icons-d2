import { EASE_OUT, EASE_RELEASE, EASE_SLOW, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion, type Part } from '../types.js'

export default defineMotion({
  label: 'Launch',
  trigger: 'press',
  play(svg, { reduced }) {
    const [arrow] = partsOf(svg)
    if (reduced) return blink(svg, arrow)
    const check = svg.querySelector(':scope > g')!
    const tick = check.querySelector<Part>('path')!
    tick.setAttribute('pathLength', '1')
    const duration = 1650
    const at = (ms: number) => ms / duration
    // transitions.dev icon swap: 2px in icon units, so it scales with the icon. Going out it builds early, while the shape
    // can still be seen; coming in it clears evenly, after the fade has shown the shape. Easing sits on each step.
    const soft = { filter: 'blur(2px)' }
    const sharp = { filter: 'none' }
    return [
      // Drawn back, let go, and gone; once the check has had its moment, the arrow fades in where it began.
      move(
        arrow,
        [
          { transform: 'translate(0, 0)' },
          { transform: 'translate(-3.8px, 3.8px)', offset: at(220), easing: EASE_RELEASE },
          { transform: 'translate(14px, -14px)', offset: at(520) },
          { transform: 'translate(0, 0)', offset: at(521) },
          { transform: 'translate(0, 0)' },
        ],
        { duration, easing: EASE_OUT },
      ),
      move(
        arrow,
        [{ opacity: 1 }, { opacity: 1, offset: at(300) }, { opacity: 0, offset: at(490) }, { opacity: 0, offset: at(1320) }, { opacity: 1 }],
        { duration, easing: 'ease' },
      ),
      move(
        check,
        [
          { opacity: 0, transform: 'scale(0.92)' },
          { opacity: 0, transform: 'scale(0.92)', offset: at(440) },
          { opacity: 1, transform: 'scale(1)', offset: at(700) },
          { opacity: 1, transform: 'scale(1)', offset: at(1180) },
          { opacity: 0, transform: 'scale(1)', offset: at(1350) },
          { opacity: 0, transform: 'scale(1)' },
        ],
        { duration, easing: EASE_OUT },
      ),
      move(
        arrow,
        [
          sharp,
          { ...sharp, offset: at(300), easing: EASE_OUT },
          { ...soft, offset: at(490) },
          { ...soft, offset: at(1320), easing: EASE_SLOW },
          sharp,
        ],
        { duration },
      ),
      move(
        check,
        [
          soft,
          { ...soft, offset: at(440), easing: EASE_SLOW },
          { ...sharp, offset: at(700) },
          { ...sharp, offset: at(1120), easing: EASE_OUT },
          { ...soft, offset: at(1350) },
          soft,
        ],
        { duration },
      ),
      // The tick is written once its ring is clear enough to see it, and finished well before the ring blurs out.
      // It starts a hair before the path: bakeMotion rounds, and any sliver of a round-capped stroke shows as a dot.
      tick.animate(
        [
          { strokeDasharray: '1 2', strokeDashoffset: 1.02 },
          { strokeDasharray: '1 2', strokeDashoffset: 0 },
        ],
        { duration: 320, delay: 560, easing: EASE_SLOW, fill: 'backwards' },
      ),
    ]
  },
})
