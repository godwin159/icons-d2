import { EASE_OUT, EASE_RELEASE, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

/** How far each arrow travels, in icon units. The artwork needs 18.3 of the 24 to clear the box, round caps included. */
const EXIT_TRAVEL = 18.5

export default defineMotion({
  label: 'Exit',
  trigger: 'hover',
  play(svg, { reduced }) {
    const [arrow] = partsOf(svg)
    if (reduced) return blink(svg, arrow)
    const next = svg.querySelector(':scope > g')!
    // The box does the hiding, so the stroke never fades. Set here too, so it clips wherever the SVG is pasted.
    svg.style.overflow = 'hidden'
    const duration = 930
    const away = `translate(${EXIT_TRAVEL}px, ${-EXIT_TRAVEL}px)`
    const parked = `translate(${-EXIT_TRAVEL}px, ${EXIT_TRAVEL}px)`
    return [
      // For links that leave the site: the arrow goes out top right, then the next one comes in from the bottom left.
      // Two arrows, so neither has to jump across the box, and the last frame is the same picture as the first.
      move(arrow, [{ transform: 'translate(0, 0)', easing: EASE_RELEASE }, { transform: away, offset: 0.4 }, { transform: away }], { duration }),
      move(next, [{ transform: parked }, { transform: parked, offset: 0.4, easing: EASE_OUT }, { transform: 'translate(0, 0)' }], { duration }),
    ]
  },
})
