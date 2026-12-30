import { EASE_OUT, EASE_SLOW, blink, extraOf, move, partsOf } from '../lib/motion.js'
import { leanCopy } from '../lib/copy.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Copy → copied',
  trigger: 'hold',
  play: leanCopy,
  press(svg, { reduced }) {
    const [front, back, tick] = partsOf(svg)
    const running = [front, back].flatMap(part => part.getAnimations())
    // One confirmation at a time: a second press on the way would snap the sheets back.
    if (running.some(a => a.id === 'press') || (reduced && running.length)) return running
    if (reduced) return [front, back].flatMap(part => blink(svg, part))
    const duration = 1800
    const at = (ms: number) => ms / duration
    // A little blur, in icon units, so the sheets melt into the check instead of two shapes crossing.
    const soft = { filter: 'blur(1.5px)' }
    const sharp = { filter: 'blur(0px)' }
    // `scale` and not `transform`, which is the hover's: so the sheets shrink from wherever the hover has them.
    const shown = { opacity: 1, scale: '1', ...sharp }
    const hidden = { opacity: 0, scale: '0.8', ...soft }
    const sheet = [shown, { ...hidden, offset: at(160) }, { ...hidden, offset: at(1500) }, shown]
    tick.setAttribute('pathLength', '1')
    return [
      // The sheets make way for the check, which stays long enough to read, then they come back.
      move(front, sheet, { duration, easing: EASE_OUT, id: 'press' }),
      move(back, sheet, { duration, easing: EASE_OUT, id: 'press' }),
      move(
        extraOf(svg),
        [{ opacity: 0 }, { opacity: 0, offset: at(30) }, { opacity: 1, offset: at(90) }, { opacity: 1, offset: at(1350) }, { opacity: 0, offset: at(1500) }, { opacity: 0 }],
        { duration, easing: 'ease' },
      ),
      // Evenly eased coming in, so it is still clearing once the check can be seen.
      move(
        extraOf(svg),
        [soft, { ...soft, offset: at(30), easing: EASE_SLOW }, { ...sharp, offset: at(280) }, { ...sharp, offset: at(1330), easing: EASE_OUT }, { ...soft, offset: at(1500) }, soft],
        { duration },
      ),
      tick.animate(
        [
          { strokeDasharray: '1 2', strokeDashoffset: 1.02 },
          { strokeDasharray: '1 2', strokeDashoffset: 0 },
        ],
        { duration: 320, delay: 40, easing: EASE_OUT, fill: 'backwards' },
      ),
    ]
  },
})
