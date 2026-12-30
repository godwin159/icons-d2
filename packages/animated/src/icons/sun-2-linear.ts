import { EASE_OUT, arrive, extraOf, move, partsOf, rootOf, soften } from '../lib/motion.js'
import { defineMotion, type Part } from '../types.js'

/** The moon's stars, small and unseen until they come out. Like `arrive`, a click mid-way carries on from where they are. */
function twinkle(stars: Part, on: boolean, options: KeyframeAnimationOptions): Animation {
  Object.assign(stars.style, { transform: 'scale(0.4)', opacity: '0' })
  return move(stars, [{ transform: on ? 'none' : 'scale(0.4)', opacity: on ? 1 : 0 }], options, '17.5px 6.9px')
}

export default defineMotion({
  label: 'Light ↔ dark',
  trigger: 'toggle',
  play(svg, { reduced, on }) {
    const [core, ...rest] = partsOf(svg)
    const rays = rest.slice(0, 8)
    const [stars, moon] = rest.slice(8)
    const options: KeyframeAnimationOptions = { duration: reduced ? 0 : 420, easing: EASE_OUT, fill: 'forwards' }
    return [
      // A little blur, in icon units, so one melts into the other instead of two shapes crossing.
      soften(rootOf(svg), !on, reduced),
      soften(extraOf(svg), on, reduced),
      // The rays pull into the core as the sun turns away, and the moon swings into its place.
      ...rays.map(ray => move(ray, [{ transform: on ? 'rotate(60deg) scale(0.4)' : 'rotate(0deg) scale(1)', opacity: on ? 0 : 1 }], options)),
      move(core, [{ transform: on ? 'scale(0.5)' : 'scale(1)', opacity: on ? 0 : 1 }], options),
      move(extraOf(svg), [{ opacity: on ? 1 : 0 }], options),
      arrive(moon, 'rotate(-70deg) scale(0.6)', on, options),
      // The stars come out once the moon is nearly up, growing where they are, and go first when the sun returns.
      twinkle(stars, on, { ...options, delay: on && !reduced ? 140 : 0 }),
    ]
  },
})
