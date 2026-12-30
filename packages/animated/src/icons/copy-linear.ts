import { leanCopy } from '../lib/copy.js'
import { defineMotion } from '../types.js'

export default defineMotion({
  label: 'Duplicate',
  trigger: 'hold',
  play: leanCopy,
})
