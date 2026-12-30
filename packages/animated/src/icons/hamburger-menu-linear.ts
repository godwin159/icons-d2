import { EASE_IN_OUT, move, partsOf } from '../lib/motion.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Menu ↔ close',
  trigger: 'toggle',
  play(svg, { reduced, on }) {
    const [top, middle, bottom] = partsOf(svg)
    const options: KeyframeAnimationOptions = { duration: reduced ? 0 : 260, easing: EASE_IN_OUT, fill: 'forwards' }
    // Single end keyframes: each animation starts from wherever the line is now, so rapid clicks reverse smoothly.
    return [
      move(top, [{ transform: on ? 'translateY(5px) rotate(45deg) scaleX(0.88)' : 'none' }], options, '12px 7px'),
      move(middle, [{ transform: on ? 'scaleX(0.2)' : 'none', opacity: on ? 0 : 1 }], options),
      move(bottom, [{ transform: on ? 'translateY(-5px) rotate(-45deg) scaleX(0.88)' : 'none' }], options, '12px 17px'),
    ]
  },
})
