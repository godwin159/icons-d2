import { EASE_SETTLE, EASE_SLOW, shiftOf, spring } from '../lib/motion.js'
import { KNOB_FILL, KNOB_LAG, KNOB_OUT, SLIDERS, fillsOf, knobsOf, newSetting, slideKnob } from '../lib/tuning.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Tune',
  trigger: 'hold',
  tolerance: 0.02,
  play(svg, { reduced, on }) {
    const knobs = knobsOf(svg)
    const fills = fillsOf(svg)
    const widths = fills.map(fill => getComputedStyle(fill).strokeWidth)
    // Someone at the controls: every knob slides to a new value, a different one each time, and fills in while it is in
    // use. Leaving puts the settings back and empties the knobs. Reduced motion fills them where they are.
    const slides = reduced
      ? []
      : SLIDERS.flatMap(({ home }, i) =>
          on
            ? slideKnob(svg, i, [{ at: newSetting(i), ms: KNOB_OUT + i * KNOB_LAG, easing: EASE_SETTLE }], { fill: 'forwards' })
            : slideKnob(svg, i, spring(home + shiftOf(knobs[i]), home), {}),
        )
    // The hole closes from its edge to its centre, and opens again the same way.
    const closing = fills.map((fill, i) =>
      fill.animate([{ strokeWidth: widths[i] }, { strokeWidth: `${on ? KNOB_FILL : 0}px` }], { duration: on ? 320 : 240, easing: EASE_SLOW, fill: 'forwards' }),
    )
    return [...slides, ...closing]
  },
})
