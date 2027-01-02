// The icons-d2 MCP server: four read-only tools over the bundled icon data.
import { MOTIONS } from '@icons-d2/animated'
import { McpServer } from '@modelcontextprotocol/server'
import * as z from 'zod/v4'
import { loadSets, type Icon, type IconSet } from './data.js'
import { filterSets, findIcon, resolveSetId, resolveStyleId, search } from './search.js'
import { credit, PLATFORMS, snippet, svgMarkup } from './snippets.js'

export const VERSION = '0.2.1'

const text = (value: string) => ({ content: [{ type: 'text' as const, text: value }] })
const json = (value: unknown) => text(JSON.stringify(value, null, 2))
const fail = (message: string) => ({ ...text(message), isError: true })

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

const summary = (icon: Icon) => ({ name: icon.name, set: icon.set.id, base: icon.base, style: icon.style, category: icon.category })

const setIdsHelp = (sets: IconSet[]) => sets.map(s => `${s.id} (${s.label})`).join(', ')

/** Sets draw at different widths (Solar and Vadivam 1.5, Sticker 2), which shows when their icons sit side by side. */
const MIXING_RULE =
  'When a project uses stroked icons from more than one set, pass the same strokeWidth to get_icon for all of them: the ' +
  'width the project already uses, or 1.5 if it has none (2 for icons at 16px and below). astro, android and html-sprite keep each set\'s own width, so ' +
  'use one set there. Don\'t mix Pixelarticons or Sticker with other sets unless the user asks.'

/** Most interfaces want plain icons that follow the text color, so anything else waits for the user to ask. */
const COLOR_RULE =
  'Icons are one color by default: currentColor, which follows the text color. Keep that default. Leave color out unless the ' +
  'user names a color, and pass secondaryColor only when the user asks for a two-color (duo) icon. Never pick colors ' +
  'yourself. Only Sticker icons are multicolor: use them only when the user asks for stickers or colorful icons.'

const STYLE_RULE =
  'Unless the user asks for another style or the project already uses one, pick a plain style: Solar linear, or bold for a ' +
  'filled icon. Use the two-tone styles (line-duotone, line-dual, bold-duotone, duotone) only on request.'

export function createServer(sets: IconSet[] = loadSets()): McpServer {
  const server = new McpServer(
    { name: 'icons-d2', version: VERSION },
    {
      instructions:
        'icons-d2 icons: Solar (7 styles, the default), Pixelarticons, withicons Sticker and Vadivam (outline, solid, duotone). ' +
        'Find icons with search_icons, then call get_icon with the name and the platform the user codes for to get ' +
        'ready-to-paste code. ' + COLOR_RULE + ' ' + STYLE_RULE + ' Solar is CC BY 4.0: tell the user to keep the credit line get_icon returns. ' +
        MIXING_RULE,
    },
  )

  server.registerTool(
    'list_icon_sets',
    {
      title: 'List icon sets',
      description: 'Lists the icon sets with their styles, icon counts, categories and licences. Call it to learn what styles and categories search_icons accepts.',
      inputSchema: z.object({}),
      annotations: READ_ONLY,
    },
    async () =>
      json(
        sets.map(s => {
          const categories = new Map<string, number>()
          for (const i of s.icons) categories.set(i.category, (categories.get(i.category) ?? 0) + 1)
          return {
            id: s.id,
            label: s.label,
            icons: s.icons.length,
            shapes: new Set(s.icons.map(i => i.base)).size,
            styles: s.styles.map(st => ({ id: st.id, label: st.label, stroked: st.stroked, icons: s.icons.filter(i => i.style === st.id).length })),
            defaultStrokeWidth: s.defaultStrokeWidth,
            multicolor: s.multicolor,
            npmSubpath: s.subpath || '(package root)',
            categories: Object.fromEntries([...categories].sort((a, b) => b[1] - a[1])),
            license: { ...s.license, credit: credit(s) },
            source: `${s.id === 'vadivam' ? 'npm' : 'Iconify'} ${s.id}@${s.version}`,
          }
        }),
      ),
  )

  server.registerTool(
    'search_icons',
    {
      title: 'Search icons',
      description:
        'Searches icons by name, alias, category and related words ("email" also finds letter and inbox), best match first. Use plain words ("bell", "arrow left", "trash"). ' +
        'Returns one row per shape with the icon names of each style (Solar has 7: linear, line-duotone, line-dual, broken, outline, bold, bold-duotone). ' +
        STYLE_RULE + ' Pass an icon name to get_icon for its SVG and code.',
      inputSchema: z.object({
        query: z.string().describe('What to look for, e.g. "bell", "shopping cart", "arrow-left".'),
        set: z.string().optional().describe(`Only this set: ${setIdsHelp(sets)}.`),
        style: z.string().optional().describe('Only this style, e.g. "linear" or "bold" (Solar), "regular" (Pixelarticons), "outline" (Vadivam).'),
        category: z.string().optional().describe('Only this category, as list_icon_sets reports it.'),
        limit: z.number().int().min(1).max(200).optional().describe('Most shapes to return. Default 30.'),
      }),
      annotations: READ_ONLY,
    },
    async ({ query, set, style, category, limit }) => {
      if (set && !resolveSetId(sets, set)) return fail(`Unknown set "${set}". Known: ${setIdsHelp(sets)}.`)
      const searched = filterSets(sets, set)
      if (style && !resolveStyleId(searched, style)) {
        const known = [...new Set(searched.flatMap(s => s.styles.map(st => st.id)))].join(', ')
        return fail(`Unknown style "${style}"${set ? ` in ${set}` : ''}. Known: ${known}.`)
      }
      // One row per shape: the 7 Solar styles of `home` are one result, not seven.
      const { hits } = search(sets, query, { set, style, category, limit: Number.POSITIVE_INFINITY })
      if (!hits.length) return text(`No icons match "${query}". Try a broader or different word, or drop the style/category filter.`)
      const shapes = new Map<string, { set: string; shape: string; category: string; icons: string[] }>()
      for (const { icon } of hits) {
        const key = `${icon.set.id}:${icon.base}`
        const row = shapes.get(key) ?? { set: icon.set.id, shape: icon.base, category: icon.category, icons: [] }
        row.icons.push(icon.name)
        shapes.set(key, row)
      }
      const rows = [...shapes.values()]
      const shown = rows.slice(0, limit ?? 30)
      return json({ query, shapes: rows.length, shown: shown.length, results: shown })
    },
  )

  server.registerTool(
    'get_icon',
    {
      title: 'Get icon',
      description:
        'Returns one icon as SVG plus install and usage code for a platform, and the licence credit to keep. ' +
        'Platforms: ' + PLATFORMS.join(', ') + '. Leave size, color and strokeWidth out for the defaults (24, currentColor, the set\'s stroke). ' +
        COLOR_RULE + ' ' + MIXING_RULE,
      inputSchema: z.object({
        name: z.string().describe('Icon name from search_icons, e.g. "bell-linear".'),
        set: z.string().optional().describe(`Set to look in when a name exists in several: ${setIdsHelp(sets)}. Default: the first set that has it, Solar first.`),
        platform: z.enum(PLATFORMS).optional().describe('Code to return. Default svg.'),
        size: z.number().positive().max(1024).optional().describe('Size in px (pt / dp on native). Default 24.'),
        color: z.string().max(64).optional().describe('Only when the user names a color. Any CSS color; use #rrggbb for Swift, Flutter and Android. Default currentColor.'),
        secondaryColor: z.string().max(64).optional().describe('Only when the user asks for a two-color (duo) icon: the color of the second part. Works on the styles line-dual, line-duotone, bold-duotone and duotone. React, Vue, Svelte and Angular get it as a prop, other platforms as SVG.'),
        strokeWidth: z.number().positive().max(8).optional().describe('Stroked styles only. Default: the set\'s own width (Solar and Vadivam 1.5, Sticker 2); at size 16 and below, Solar and Vadivam default to 2. Use one value for every icon when mixing sets.'),
        label: z.string().max(200).optional().describe('Accessible name. Leave out for a decorative icon.'),
      }),
      annotations: READ_ONLY,
    },
    async ({ name, set, platform = 'svg', size, color, secondaryColor, strokeWidth, label }) => {
      if (set && !resolveSetId(sets, set)) return fail(`Unknown set "${set}". Known: ${setIdsHelp(sets)}.`)
      const icon = findIcon(sets, name, set)
      if (!icon) {
        const close = search(sets, name.replace(/\.svg$/, ''), { set, limit: 8 }).hits.map(h => h.icon.name)
        return fail(`No icon named "${name}"${set ? ` in ${set}` : ''}.${close.length ? ` Closest: ${close.join(', ')}.` : ''} Use search_icons to find names.`)
      }
      const options = { size, color, secondaryColor, strokeWidth, label }
      const code = snippet(icon, platform, options)
      const styles = icon.set.icons.filter(i => i.base === icon.base).map(i => i.name)
      const motions = icon.set.id === 'solar' ? MOTIONS.filter(m => m.name === icon.name) : []
      return json({
        icon: summary(icon),
        platform,
        install: code.install,
        code: code.code,
        language: code.language,
        svg: platform === 'svg' ? undefined : svgMarkup(icon, options),
        notes: code.notes.length ? code.notes : undefined,
        otherStyles: styles.length > 1 ? styles.filter(n => n !== icon.name) : undefined,
        animated: motions.length
          ? `@icons-d2/animated has ${motions.map(m => `"${m.label}" (id ${m.id}, ${m.trigger})`).join(', ')} for this icon. See list_animations.`
          : undefined,
        license: { spdx: icon.set.license.spdx, attributionRequired: icon.set.license.attributionRequired, credit: credit(icon.set) },
      })
    },
  )

  server.registerTool(
    'list_animations',
    {
      title: 'List animated icons',
      description: 'Lists the micro-animations in @icons-d2/animated (Solar Linear icons) and how to play one.',
      inputSchema: z.object({}),
      annotations: READ_ONLY,
    },
    async () =>
      json({
        install: 'npm i @icons-d2/animated',
        motions: MOTIONS.map(({ id, name, label, trigger, press, ownSvg }) => ({ id, icon: name, motion: label, trigger, press: Boolean(press), ownSvg })),
        play: "import { playMotion } from '@icons-d2/animated'\n// svg: the rendered <svg> of getMotion(id).svg, or of the matching icon from any icons-d2 web package when ownSvg is false\nplayMotion(svg, 'bell-linear') // hover motions: call on pointerenter\nplayMotion(svg, 'hamburger-menu-linear', { on: open }) // toggle motions\nplayMotion(svg, 'sidebar-open-linear', { on: hovered }) // hold motions: true on pointerenter, false on pointerleave\nplayMotion(svg, 'copy-linear-check', { press: true }) // hold motions with press: true, on click",
        bake: "import { bakeMotion } from '@icons-d2/animated'\nbakeMotion('bell-linear')?.svg // standalone SVG that loops with CSS keyframes (runs in a browser)",
        notes: ['hover motions play once per trigger; press motions play once per click; toggle motions animate between two states; hold motions keep a pose until you send them home.', 'Reduced motion is respected: hover and hold motions become a short opacity dip, toggles switch instantly.'],
      }),
  )

  return server
}

