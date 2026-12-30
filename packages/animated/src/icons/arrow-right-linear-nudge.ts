import { EASE_OUT, EASE_SETTLE, blink, move, partsOf } from '../lib/motion.js'
import { defineMotion, type Part } from '../types.js'

export default defineMotion({
  label: 'Nudge',
  trigger: 'hold',
  play(svg, { reduced, on }) {
    if (reduced) return on ? blink(svg) : []
    const [stem, head] = partsOf(svg)
    // The head steps out of the icon's box, so the svg must not clip it.
    svg.style.overflow = 'visible'
    // Each part sets off from wherever it is now, so a change of mind mid-move never snaps to a first frame. Older runs
    // are dropped, or a launch still waiting its turn would tug at an arrow already on its way home.
    const go = (part: Part, frames: Keyframe[], options: KeyframeAnimationOptions) => {
      const now = { transform: getComputedStyle(part).transform }
      part.getAnimations().forEach(a => a.cancel())
      return move(part, [now, ...frames], { ...options, fill: 'forwards' })
    }
    if (!on) return [head, stem].map(part => go(part, [{ transform: 'translateX(0px)' }], { duration: 670, easing: EASE_SETTLE }))
    // The wind-up: both parts draw back as one and slow to a stop, like a spring being loaded. Then it lets go at full
    // speed. The stem is held a moment longer, so the head tears away from it and it catches up while still in flight.
    const windUp = 260
    const lag = 75
    const launch = 700
    const duration = windUp + lag + launch
    const back = { transform: 'translateX(-2.5px)' }
    const out = { transform: 'translateX(7px)' }
    return [
      go(head, [{ ...back, offset: windUp / duration, easing: EASE_OUT }, { ...out, offset: (windUp + launch) / duration }, out], { duration, easing: EASE_SETTLE }),
      go(stem, [{ ...back, offset: windUp / duration }, { ...back, offset: (windUp + lag) / duration, easing: EASE_OUT }, out], { duration, easing: EASE_SETTLE }),
    ]
  },
})
