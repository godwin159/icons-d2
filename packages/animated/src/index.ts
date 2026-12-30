// Every animated icon, from src/icons/ by scripts/targets/animated.mjs.
export * from './generated/index.js'
export { getMotion, MOTION_NAMES, MOTIONS, playMotion } from './play.js'
export { bakeMotion } from './bake.js'
export type { BakedIcon } from './bake.js'
export { EASE_IN_OUT, EASE_OUT, partsOf } from './lib/motion.js'
export type { AnimatedIcon, Motion, PlayOptions } from './types.js'
