// Loads the icon sets this project ships (Iconify JSON packages, plus Vadivam's own package) into one shape every platform
// target reads.
//
//   loadSets()   → [solar, pixelarticons, sticker, vadivam]   one context per set (see the IconSet doc below)
//   loadSet(id)  → a single set
//
// Licenses travel with every output: Solar is © 480 Design, CC BY 4.0 (attribution required); Pixelarticons,
// withicons Sticker and Vadivam are MIT (keep the copyright and permission notice). See LICENSE-ICONS.md.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dualBody, refineSolar } from './refine.mjs'
import { readVadivam, VADIVAM_STROKE_WIDTH } from './vadivam.mjs'

export const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const require = createRequire(import.meta.url)

export const DEFAULT_SIZE = 24
/** Solar's stroke width; each set declares its own (`defaultStrokeWidth`). Kept for older imports. */
export const DEFAULT_STROKE_WIDTH = 1.5

/** `bell-linear` → `BellLinear`; names starting with a digit get an `Icon` prefix. */
export const pascal = name => {
  const id = name
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
  return /^[0-9]/.test(id) ? `Icon${id}` : id
}
/** `bell-linear` → `bellLinear` (same digit rule as pascal). */
export const camelName = name => {
  const p = pascal(name)
  return p.charAt(0).toLowerCase() + p.slice(1)
}
/** `snake_case` with a leading-digit guard: `bell-linear` → `bell_linear`, `4k-linear` → `icon_4k_linear`. */
export const snakeName = name => (/^[0-9]/.test(name) ? `icon_${name}` : name).replace(/-/g, '_')

/** SVG attribute → JSX prop name. `data-*` and `aria-*` stay kebab-case, as React expects. */
export const camel = attr => (/^(data|aria)-/.test(attr) ? attr : attr.replace(/-([a-z])/g, (_, c) => c.toUpperCase()))

/**
 * Parses Iconify's SVG body (well-formed, no text nodes, no comments) into [tag, attrs, children] tuples.
 * Attribute names are kept as written in SVG (kebab-case) unless `camelCase` is set.
 */
export function parseBody(body, { camelCase = false } = {}) {
  const rootNode = ['root', {}, []]
  const stack = [rootNode]
  const tagRe = /<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z][\w:-]*="[^"]*")*)\s*(\/?)>/g
  let last = 0
  for (const m of body.matchAll(tagRe)) {
    if (body.slice(last, m.index).trim()) throw new Error(`Unexpected text in body: ${body}`)
    last = m.index + m[0].length
    const [, closing, tag, rawAttrs, selfClosing] = m
    if (closing) {
      const open = stack.pop()
      if (open[0] !== tag) throw new Error(`Mismatched </${tag}> in ${body}`)
      continue
    }
    const attrs = {}
    for (const a of rawAttrs.matchAll(/([a-zA-Z][\w:-]*)="([^"]*)"/g)) attrs[camelCase ? camel(a[1]) : a[1]] = a[2]
    const node = [tag, attrs, []]
    stack.at(-1)[2].push(node)
    if (!selfClosing) stack.push(node)
  }
  if (stack.length !== 1) throw new Error(`Unclosed tag in ${body}`)
  return rootNode[2]
}

/** Drops empty children arrays: [tag, attrs] or [tag, attrs, children]. */
export const compact = nodes => nodes.map(([tag, attrs, children]) => (children.length ? [tag, attrs, compact(children)] : [tag, attrs]))

/** A standalone SVG document for an icon body (24×24 viewBox, currentColor). */
export const svgDocument = (body, size = DEFAULT_SIZE) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24">${body}</svg>`


/**
 * Set definitions. `subpath` is where the set lives inside each package (`''` = package root, so Solar keeps
 * `@icons-d2/react`; Pixelarticons is `@icons-d2/react/pixelarticons`). `prefix` namespaces flat outputs (Android drawables,
 * sprite files). Styles list every variant in display order; `suffix` is the Iconify name suffix (`''` = none).
 * Optional: `read` loads a data package (named in `iconify`) that isn't Iconify JSON, `previewUrl` replaces the Iconify
 * preview link, and `modified` marks artwork changed without `refine`, for the credit line in generated files.
 */
const DEFINITIONS = {
  solar: {
    id: 'solar',
    label: 'Solar',
    iconify: '@iconify-json/solar',
    subpath: '',
    prefix: 'solar',
    defaultStrokeWidth: 1.5,
    license: {
      spdx: 'CC-BY-4.0',
      title: 'CC BY 4.0',
      url: 'https://creativecommons.org/licenses/by/4.0/',
      author: '480 Design',
      authorUrl: 'https://www.figma.com/community/file/1166831539721848736',
      attributionRequired: true,
    },
    // icons-d2 "Precision" refinement (scripts/lib/refine.mjs): line styles on a 20 px keyline, round joins, and a
    // derived `line-dual` style whose secondary parts carry data-color="color-2".
    refine: refineSolar,
    derived: [{ style: 'line-dual', from: 'line-duotone', body: dualBody }],
    styles: [
      { id: 'linear', label: 'Linear', suffix: 'linear' },
      { id: 'line-duotone', label: 'Line Duotone', suffix: 'line-duotone' },
      { id: 'line-dual', label: 'Line Dual', suffix: 'line-dual' },
      { id: 'broken', label: 'Broken', suffix: 'broken' },
      { id: 'outline', label: 'Outline', suffix: 'outline' },
      { id: 'bold', label: 'Bold', suffix: 'bold' },
      { id: 'bold-duotone', label: 'Bold Duotone', suffix: 'bold-duotone' },
    ],
  },
  pixelarticons: {
    id: 'pixelarticons',
    label: 'Pixelarticons',
    iconify: '@iconify-json/pixelarticons',
    subpath: 'pixelarticons',
    prefix: 'px',
    // Pixel shapes are filled squares on a 1-unit grid; no style draws with strokes, so strokeWidth never applies.
    defaultStrokeWidth: 1.5,
    license: {
      spdx: 'MIT',
      title: 'MIT',
      url: 'https://github.com/halfmage/pixelarticons/blob/master/LICENSE',
      author: 'Gerrit Halfmann',
      authorUrl: 'https://github.com/halfmage/pixelarticons',
      attributionRequired: false,
    },
    styles: [
      { id: 'regular', label: 'Regular', suffix: '' },
      { id: 'sharp', label: 'Sharp', suffix: 'sharp' },
      { id: 'solid', label: 'Solid', suffix: 'solid' },
    ],
  },
  'withicons-sticker': {
    id: 'withicons-sticker',
    label: 'withicons Sticker',
    iconify: '@iconify-json/withicons-sticker',
    subpath: 'sticker',
    prefix: 'wis',
    defaultStrokeWidth: 2,
    // Every icon carries its own fixed palette (outline, fill, shine, shadow); `color` does not recolor it.
    multicolor: true,
    license: {
      spdx: 'MIT',
      title: 'MIT',
      url: 'https://github.com/withevergrow/withicons/blob/main/LICENSE',
      author: 'Evergrow',
      authorUrl: 'https://github.com/withevergrow/withicons',
      attributionRequired: false,
    },
    styles: [{ id: 'sticker', label: 'Sticker', suffix: '' }],
  },
  vadivam: {
    id: 'vadivam',
    label: 'Vadivam',
    iconify: 'vadivam',
    read: readVadivam,
    previewUrl: icon => `https://vadivam.praveenjuge.com/icons/${icon.base}`,
    subpath: 'vadivam',
    prefix: 'vad',
    // Outline and Duotone: round-cap, round-join strokes on a 24 px grid. Solid: filled shapes.
    defaultStrokeWidth: VADIVAM_STROKE_WIDTH,
    modified: true,
    license: {
      spdx: 'MIT',
      title: 'MIT',
      url: 'https://github.com/praveenjuge/vadivam/blob/main/LICENSE',
      author: 'Praveen Juge',
      authorUrl: 'https://github.com/praveenjuge/vadivam',
      attributionRequired: false,
    },
    styles: [
      { id: 'outline', label: 'Outline', suffix: '' },
      { id: 'solid', label: 'Solid', suffix: 'solid' },
      { id: 'duotone', label: 'Duotone', suffix: 'duotone' },
    ],
  },
}
export const SET_IDS = Object.keys(DEFINITIONS)

/** Presentation attributes a design tool may leave on the root <svg>. They move to a <g>, since only the body is kept. */
const INHERITED = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'fill-rule', 'clip-rule']

/**
 * Icons added to a set by hand: every icons/<set id>/<name>.svg, as { name, category, body }. The name follows the
 * set's own naming (Solar needs a style suffix: `rocket-linear.svg`). `data-category` on the <svg> sets the category.
 */
function localIcons(def) {
  const dir = join(root, 'icons', def.id)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter(f => f.endsWith('.svg'))
    .map(file => {
      const at = `icons/${def.id}/${file}`
      const name = file.slice(0, -4)
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) throw new Error(`${at}: name must be kebab-case`)
      const markup = readFileSync(join(dir, file), 'utf8').replace(/<\?xml[^>]*>|<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim()
      const [svg] = parseBody(markup)
      if (svg?.[0] !== 'svg' || svg[1].viewBox !== '0 0 24 24') throw new Error(`${at}: needs one <svg> with viewBox="0 0 24 24"`)
      const inner = markup.slice(markup.indexOf('>') + 1, markup.lastIndexOf('</svg>'))
      const color = !def.multicolor && inner.concat(markup.slice(0, markup.indexOf('>'))).match(/(?:fill|stroke)="(?!none"|currentColor"|url\()([^"]+)"/)
      if (color) throw new Error(`${at}: ${def.label} icons are drawn in currentColor, found ${color[0]}`)
      const inherited = INHERITED.filter(a => svg[1][a]).map(a => ` ${a}="${svg[1][a]}"`).join('')
      return { name, category: svg[1]['data-category'], body: inherited ? `<g${inherited}>${inner}</g>` : inner }
    })
}

/**
 * One icon set, ready for the targets:
 *   id, label, subpath, prefix, defaultStrokeWidth, license   from the definition above
 *   styles     [{ id, label, suffix, stroked }]   stroked = the style draws with strokes (strokeWidth applies)
 *   icons      every visible icon, sorted by name. Each entry:
 *     set        'solar'
 *     name       'bell-linear' / 'mail-fill'   Iconify name, also the file/asset name
 *     base       'bell'                         shape name shared by the styles
 *     style      'linear'                       one of styles[].id
 *     stroked    true                           whether strokeWidth applies
 *     component  'BellLinear'                   PascalCase identifier (unique within the set)
 *     category   'Notifications'
 *     aliases    ['...']                        older Iconify names
 *     body       '<g ...>...</g>'               raw SVG inner markup (uses currentColor)
 *     elements   [[tag, attrs, children]]       parsed body, SVG attribute names (kebab-case)
 *     nodes      compacted, camelCased elements (the React package format)
 *   source     { set, version, author, license }   as Iconify reports it
 *   previewUrl(icon)  page showing the icon at its source
 *   banner(pkgName)   one-line provenance + license comment for generated files
 *   set, info, setVersion   the raw Iconify data
 */
export function loadSet(id) {
  const def = DEFINITIONS[id]
  if (!def) throw new Error(`Unknown icon set "${id}". Known: ${SET_IDS.join(', ')}`)
  const dir = dirname(require.resolve(`${def.iconify}/package.json`))
  const readJson = file => JSON.parse(readFileSync(join(dir, file), 'utf8'))
  const { set, info, metadata } = def.read ? def.read() : { set: readJson('icons.json'), info: readJson('info.json'), metadata: readJson('metadata.json') }
  const setVersion = readJson('package.json').version

  const categoryOf = new Map()
  for (const [category, names] of Object.entries(metadata.categories ?? {})) for (const n of names) categoryOf.set(n, category)
  const aliasesOf = new Map()
  for (const [alias, { parent }] of Object.entries(set.aliases ?? {})) {
    if (!aliasesOf.has(parent)) aliasesOf.set(parent, [])
    aliasesOf.get(parent).push(alias)
  }

  // Longest suffix first, so "bold-duotone" wins over "bold"; the empty suffix (if any) is the fallback.
  const bySuffix = [...def.styles].filter(s => s.suffix).sort((a, b) => b.suffix.length - a.suffix.length)
  const plain = def.styles.find(s => !s.suffix)

  const icons = []
  const seen = new Map()
  for (const [name, icon] of Object.entries(set.icons)) {
    if (icon.hidden) continue
    // A reader that knows the style says so; otherwise it comes from the name.
    const style = (icon.style ? def.styles.find(s => s.id === icon.style) : bySuffix.find(s => name.endsWith(`-${s.suffix}`))) ?? plain
    if (!style) throw new Error(`${def.label}: icon without a style suffix: ${name}`)
    const base = style.suffix ? name.slice(0, -(style.suffix.length + 1)) : name
    // `class` hooks (withicons' wm-shadow, wm-shine…) only matter to the author's own CSS; no output uses them.
    const raw = icon.body.replace(/\s+class="[^"]*"/g, '')
    add(name, base, style, def.refine ? def.refine(raw, style.id, base) : raw, categoryOf.get(name), aliasesOf.get(name) ?? [])
    // Styles derived from this one (Solar's line-dual from line-duotone) reuse its refined geometry.
    for (const derived of def.derived ?? []) {
      if (derived.from !== style.id) continue
      const target = def.styles.find(s => s.id === derived.style)
      const derivedName = `${base}-${target.suffix}`
      add(derivedName, base, target, derived.body(def.refine ? def.refine(raw, derived.style, base) : raw, derivedName), categoryOf.get(name), [])
    }
  }
  const local = localIcons(def)
  for (const { name, category, body } of local) {
    const style = bySuffix.find(s => name.endsWith(`-${s.suffix}`)) ?? plain
    if (!style) throw new Error(`icons/${def.id}/${name}.svg: name must end in a style: ${bySuffix.map(s => `-${s.suffix}`).join(', ')}`)
    // Drawn for this library, so the set's refinement doesn't apply.
    add(name, style.suffix ? name.slice(0, -(style.suffix.length + 1)) : name, style, body, category, [])
  }
  function add(name, base, style, body, category, aliases) {
    const component = pascal(name)
    if (seen.has(component)) throw new Error(`${def.label}: component name clash: ${name} and ${seen.get(component)}`)
    seen.set(component, name)
    icons.push({
      set: def.id,
      name,
      base,
      style: style.id,
      component,
      category: category ?? 'Other',
      aliases,
      body,
      elements: parseBody(body),
      nodes: compact(parseBody(body, { camelCase: true })),
    })
  }
  icons.sort((a, b) => a.name.localeCompare(b.name))

  // A style is "stroked" when its icons draw with strokes, so a strokeWidth prop means something.
  const styles = def.styles.map(s => ({ ...s, stroked: icons.some(i => i.style === s.id && i.body.includes('stroke-width')) }))
  const strokedIds = new Set(styles.filter(s => s.stroked).map(s => s.id))
  for (const icon of icons) icon.stroked = strokedIds.has(icon.style)

  const source = { set: def.id, version: setVersion, author: info.author, license: info.license }
  const banner = pkg =>
    `${pkg} — ${def.label} icons by ${def.license.author} (${def.license.title}), via ${def.read ? 'npm ' : 'Iconify '}${def.iconify}@${setVersion}.` +
    (def.refine || def.modified ? ' Modified by icons-d2; see LICENSE-ICONS.md.' : '') +
    (local.length ? ` Includes ${local.length} icon${local.length > 1 ? 's' : ''} added by icons-d2 (MIT).` : '')
  const previewUrl = def.previewUrl ?? (icon => `https://icon-sets.iconify.design/${def.id}/${icon.name}/`)
  const { refine, derived, read, ...meta } = def
  return { ...meta, previewUrl, multicolor: def.multicolor ?? false, styles, icons, set, info, setVersion, source, banner }
}

export const loadSets = () => SET_IDS.map(loadSet)
