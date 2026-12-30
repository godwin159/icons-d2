import { nudgeSidebar } from '../lib/sidebar.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Open sidebar',
  trigger: 'hold',
  tolerance: 0.02,
  // Toward the chevron the divider bends three quarters as far, so the two never touch.
  play: nudgeSidebar({ bow: 1.9, lean: 1.5 }),
})
