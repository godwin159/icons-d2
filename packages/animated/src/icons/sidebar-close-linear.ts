import { nudgeSidebar } from '../lib/sidebar.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Close sidebar',
  trigger: 'hold',
  tolerance: 0.02,
  play: nudgeSidebar({ bow: -2.5, lean: -1.5 }),
})
