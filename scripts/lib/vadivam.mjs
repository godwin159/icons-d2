// Reads Vadivam from the author's own `vadivam` npm package, in the shape loadSet() expects from an Iconify package.
// Iconify carries only the outline style; the package has all three, and names every icon the same in each:
//   outline → <name>     solid → <name>-solid     duotone → <name>-duotone
// Each entry says which `style` it is, because a name can't: `square-dashed-top-solid` is an outline shape.
import { icons as source } from 'vadivam/manifest'
import { lucideAliases } from '../../node_modules/vadivam/dist/lucide-aliases.js'

/** The author draws lines at 2; here they are 1.5, like Solar's, so the two sets sit together. */
export const VADIVAM_STROKE_WIDTH = 1.5
const STROKE = `fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${VADIVAM_STROKE_WIDTH}"`
const LINE_ROOT = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
const SOLID_ROOT = 'viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd"'

/** The paths of an SVG file as [d, opacity, filled], after checking that it is drawn the way this file expects. */
function pathsOf(svg, root, name) {
  const [, attrs, inner] = svg.trim().match(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="24" height="24" ([^>]*)>([\s\S]*)<\/svg>$/) ?? []
  if (attrs !== root) throw new Error(`vadivam: unexpected <svg> attributes in ${name}: ${attrs}`)
  const paths = []
  const rest = inner.replace(/<path d="([^"]+)"( fill="currentColor" stroke="none")?(?: opacity="([\d.]+)")?\/>/g, (_, d, filled, opacity) => {
    paths.push({ d, filled: Boolean(filled), opacity })
    return ''
  })
  if (rest.trim() || !paths.length) throw new Error(`vadivam: unexpected markup in ${name}: ${rest.trim()}`)
  return paths
}

const path = ({ d, opacity }, paint = '') => `<path${paint && ` ${paint}`}${opacity ? ` opacity="${opacity}"` : ''} d="${d}"/>`

/** Lines share one <g> when there are several, as in Iconify's data. Duotone's tone layers come first, under the lines. */
function lineBody(paths) {
  const tones = paths.filter(p => p.filled)
  const lines = paths.filter(p => !p.filled)
  if (paths.slice(0, tones.length).some(p => !p.filled)) throw new Error('vadivam: a tone layer is drawn over a line')
  const drawn = lines.length === 1 ? path(lines[0], STROKE) : `<g ${STROKE}>${lines.map(l => path(l)).join('')}</g>`
  return tones.map(t => path(t, 'fill="currentColor"')).join('') + drawn
}

export function readVadivam() {
  const icons = {}
  const add = (name, style, body) => {
    if (icons[name]) throw new Error(`vadivam: two icons named ${name}`)
    icons[name] = { style, body }
  }
  for (const { name, svg, solid, duotone } of source) {
    add(name, 'outline', lineBody(pathsOf(svg, LINE_ROOT, name)))
    add(`${name}-solid`, 'solid', pathsOf(solid.svg, SOLID_ROOT, `${name} (solid)`).map(p => path(p, 'fill="currentColor" fill-rule="evenodd"')).join(''))
    add(`${name}-duotone`, 'duotone', lineBody(pathsOf(duotone.svg, LINE_ROOT, `${name} (duotone)`)))
  }
  return {
    set: { icons, aliases: Object.fromEntries(Object.entries(lucideAliases).filter(([, parent]) => icons[parent]).map(([alias, parent]) => [alias, { parent }])) },
    info: {
      author: { name: 'Praveen Juge', url: 'https://github.com/praveenjuge/vadivam' },
      license: { title: 'MIT', spdx: 'MIT', url: 'https://github.com/praveenjuge/vadivam/blob/main/LICENSE' },
    },
    metadata: {},
  }
}
