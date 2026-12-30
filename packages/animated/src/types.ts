/** One drawable shape of an icon. */
export type Part = SVGGraphicsElement

/** `on` is the toggled state, or for a `hold` motion whether it should be in its pose. */
export type PlayOptions = { reduced: boolean; on: boolean }

/** What a file in src/icons/ exports: how one icon moves. */
export type Motion = {
  /** What the motion shows, e.g. `Ring`. */
  label: string
  /**
   * `hover` plays once on hover and click; `press` plays once on click only, for actions; `toggle` flips between two
   * states on click; `hold` keeps a pose for as long as the pointer stays, then eases home.
   */
  trigger: 'hover' | 'press' | 'toggle' | 'hold'
  /** Overrides bakeMotion's TOLERANCE, for motions with enough moving parts to make the baked CSS long. */
  tolerance?: number
  play: (svg: SVGSVGElement, opts: PlayOptions) => Animation[]
  /** What a press plays on a `hold` motion, once. It is also what bakeMotion bakes. */
  press?: (svg: SVGSVGElement, opts: { reduced: boolean }) => Animation[]
}

/** A motion with its artwork: what the package exports for each file in src/icons/. */
export type AnimatedIcon = Motion & {
  /** Unique: the icon's name, plus the variant when an icon has several motions. The file name in src/icons/. */
  id: string
  /** The icon's name, as in every icons-d2 package (`bell-linear` is `BellLinear` in the component packages). */
  name: string
  /** Tells apart several motions for one icon. */
  variant?: string
  /** The icon as a standalone SVG, at rest. */
  svg: string
  /**
   * The motion needs `svg`: it moves shapes the icon packages' own icon doesn't have. When false, it also plays on the
   * matching icon from any icons-d2 package.
   */
  ownSvg: boolean
}

/** Types a motion where it is written. */
export const defineMotion = (motion: Motion): Motion => motion
