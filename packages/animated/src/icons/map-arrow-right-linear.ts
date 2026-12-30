import { EASE_LAUNCH, EASE_OUT, EASE_SLOW, blink, partsOf, rootOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

/** How far the arrow travels to be fully outside the box. */
const SEND_TRAVEL = 24

/** Where the fill waits in the .svg, just behind the tail. It fills the arrow by sliding in from here. */
const SEND_EMPTY = 'translateX(-23px)'

export default defineMotion({
  label: 'Send',
  trigger: 'hold',
  // Hover only says it is ready: a small lean the way it will go. It uses `translate`, so coming back in mid-flight adds to
  // the flight's `transform`. 1.2 units is 2px at 40px: a half pixel would soften the outline while it moves.
  play(svg, { reduced, on }) {
    if (reduced) return []
    const options: KeyframeAnimationOptions = { duration: on ? 200 : 260, easing: EASE_OUT, fill: 'forwards' }
    return [partsOf(svg)[0].animate([{ translate: on ? '1.2px 0' : '0 0' }], options)]
  },
  press(svg, { reduced }) {
    // The second part is the shape that clips the fill.
    const [arrow, , fill, tint, outline] = partsOf(svg)
    if (reduced) return blink(svg, arrow)
    // One flight at a time: a second press on the way would snap the arrow back.
    if (arrow.getAnimations().some(a => a.id === 'send')) return []
    svg.style.overflow = 'hidden'
    const flyer = rootOf(svg)
    // The copy leaves from wherever the lean is. The arrow drops it as it goes out of sight, so the next one lands at rest
    // and leans again only when the pointer comes back in.
    const lean = parseFloat(getComputedStyle(arrow).translate) || 0
    arrow.getAnimations().forEach(a => a.cancel())
    const duration = 1150
    // The copy's own animations stop once it is out of the box, so the landing costs nothing but the arrow's `transform`.
    const gone = 740
    const at = (ms: number) => ms / gone
    const parked = `translateX(${-SEND_TRAVEL}px)`
    const out = `translateX(${SEND_TRAVEL}px)`
    return [
      // A filled copy takes the arrow's place, winds back as it fills, and gathers speed on its way out to the right. It
      // turns unseen once it is out of the box, which is also how it rests.
      flyer.animate(
        [
          { transform: `translateX(${lean}px)`, easing: EASE_SLOW },
          { transform: `translateX(${lean - 2}px)`, offset: at(380), easing: EASE_LAUNCH },
          { transform: out, offset: at(700) },
          { transform: out },
        ],
        { duration: gone },
      ),
      flyer.animate([{ opacity: 1 }, { opacity: 1, offset: at(710) }, { opacity: 0 }], { duration: gone }),
      // Meanwhile the arrow itself waits outside on the left and comes in as the next one. It is the one that stays, so
      // nothing has to trade places when it lands.
      arrow.animate([{ transform: parked }, { transform: parked, offset: 660 / duration, easing: EASE_OUT }, { transform: 'translateX(0)' }], { duration, id: 'send' }),
      // The colour slides in from tail to nose behind a soft, curved front, full as the arrow lets go. Every part here moves
      // by `transform` or `opacity` alone, so nothing is redrawn on the way.
      fill.animate([{ transform: SEND_EMPTY, easing: EASE_SLOW }, { transform: 'translateX(0)', offset: at(400) }, { transform: 'translateX(0)' }], { duration: gone }),
      // The outline trades its own colour for a dark one at 70% on the fill's clock, so the arrow never dims before its
      // colour is there.
      outline.animate([{ opacity: 1, easing: EASE_SLOW }, { opacity: 0, offset: at(320) }, { opacity: 0 }], { duration: gone }),
      tint.animate([{ opacity: 0, easing: EASE_SLOW }, { opacity: 0.7, offset: at(320) }, { opacity: 0.7 }], { duration: gone }),
    ]
  },
})
