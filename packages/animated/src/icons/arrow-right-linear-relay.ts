import { EASE_RELEASE, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

/** How far apart the arrows queue in the .svg, in icon units: enough that the next head never runs into this stem. */
const RELAY_GAP = 30

export default defineMotion({
  label: 'Relay',
  trigger: 'press',
  play(svg, { reduced }) {
    if (reduced) return blink(svg, svg)
    // The box hides the arrow that waits and the one that has gone. Set here too, so it clips wherever the SVG is pasted.
    svg.style.overflow = 'hidden'
    const travel = 870
    const lag = 130
    const duration = travel + lag
    const home = { transform: 'translateX(0px)' }
    const gone = { transform: `translateX(${RELAY_GAP}px)` }
    // For a step forward: this arrow leaves head first and the next one follows it in. Both arrows make the same trip,
    // so the last frame is the same picture as the first. Held there, or a baked copy would slide back before it loops.
    const options: KeyframeAnimationOptions = { duration, fill: 'forwards' }
    return partsOf(svg).map((part, i) =>
      i % 2
        ? move(part, [{ ...home, easing: EASE_RELEASE }, { ...gone, offset: travel / duration }, gone], options)
        : move(part, [home, { ...home, offset: lag / duration, easing: EASE_RELEASE }, gone], options),
    )
  },
})
