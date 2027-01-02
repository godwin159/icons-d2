#!/usr/bin/env node
// Checks the secondaryColor prop of the web packages on every two-tone icon. Run after `pnpm build:icons`.
//   1. The copies of second-color.ts are identical, and the generator's plain-JS twin gives the same artwork.
//   2. React, Vue, Svelte and the MCP server render that artwork; without the prop an icon renders as it did before.
import assert from 'node:assert/strict'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadSets } from './lib/icon-sets.mjs'
import { withSecondColor as twin } from './lib/second-color.mjs'
import { root } from './lib/solar.mjs'

const src = ['icons', 'vue', 'angular', 'mcp'].map(p => join(root, `packages/${p}/src/second-color.ts`))
for (const file of src.slice(1)) assert.equal(readFileSync(file, 'utf8'), readFileSync(src[0], 'utf8'), `${file} differs from ${src[0]}`)
const { withSecondColor } = await import(pathToFileURL(src[0]).href)

const load = (pkg, name) => import(pathToFileURL(createRequire(join(root, `packages/${pkg}/package.json`)).resolve(name)).href)
const dist = (pkg, set, file) => import(pathToFileURL(join(root, `packages/${pkg}/dist`, set.subpath, file)).href)

const COLOR = '#ff0000'
const TWO_TONE = new Set(['line-dual', 'line-duotone', 'bold-duotone', 'duotone'])
/** Shapes and paint only, in order: what every framework must agree on, whatever it adds or however it escapes. */
const shapes = svg =>
  [...svg.replace(/<title>.*?<\/title>/g, '').matchAll(/<(?!svg|!)([\w]+)((?:\s+[\w:-]+="[^"]*")*)/g)].map(([, tag, attrs]) => [
    tag,
    ...[...attrs.matchAll(/([\w:-]+)="([^"]*)"/g)].filter(([, k]) => ['d', 'fill', 'stroke', 'opacity', 'cx', 'cy', 'r', 'stroke-width'].includes(k)).map(([, k, v]) => `${k}=${v}`).sort(),
  ])
const write = nodes => nodes.map(([tag, a, c]) => `<${tag}${Object.entries(a).map(([k, v]) => ` ${k}="${v}"`).join('')}>${write(c ?? [])}</${tag}>`).join('')

const { createElement } = await load('icons', 'react')
const { renderToStaticMarkup } = await import(pathToFileURL(createRequire(join(root, 'packages/icons/package.json')).resolve('react-dom/server')).href)
const { h } = await load('vue', 'vue')
const vueServer = await import(pathToFileURL(createRequire(createRequire(join(root, 'packages/vue/package.json')).resolve('vue')).resolve('@vue/server-renderer')).href)
const { compile } = createRequire(join(root, 'packages/svelte/package.json'))('svelte/compiler')

const render = { react: (C, props) => renderToStaticMarkup(createElement(C, props)), vue: (C, props) => vueServer.renderToString(h(C, props)) }
const { loadSets: mcpSets, svgMarkup } = await import(pathToFileURL(join(root, 'packages/mcp/dist/index.js')).href)
const mcp = new Map(mcpSets().map(s => [s.id, s]))
let count = 0
for (const set of loadSets()) {
  const icons = set.icons.filter(i => TWO_TONE.has(i.style))
  const others = set.icons.filter(i => !TWO_TONE.has(i.style)).slice(0, 50)
  if (!icons.length) continue
  const [react, vue] = await Promise.all([dist('icons', set, 'index.js'), dist('vue', set, 'index.js')])
  for (const icon of icons) {
    const elements = JSON.parse(JSON.stringify(icon.elements))
    const want = shapes(write(withSecondColor(elements, icon.name, COLOR)))
    assert.deepEqual(shapes(write(twin(elements, icon.name, COLOR))), want, `generator: ${icon.name}`)
    if (/data-color|opacity/.test(icon.body)) assert.ok(JSON.stringify(want).includes(COLOR), `no second color: ${icon.name}`)
    const plain = shapes(write(elements))
    for (const [name, lib] of Object.entries({ react, vue })) {
      assert.deepEqual(shapes(await render[name](lib[icon.component], { secondaryColor: COLOR })), want, `${name}: ${icon.name}`)
      assert.deepEqual(shapes(await render[name](lib[icon.component], {})), plain, `${name} without the prop: ${icon.name}`)
    }
    const served = mcp.get(set.id).byName.get(icon.name)
    assert.deepEqual(shapes(svgMarkup(served, { secondaryColor: COLOR })), want, `mcp: ${icon.name}`)
    assert.deepEqual(shapes(svgMarkup(served)), plain, `mcp without secondaryColor: ${icon.name}`)
    count++
  }
  for (const icon of others) assert.equal(render.react(react[icon.component], { secondaryColor: COLOR }), render.react(react[icon.component], {}), icon.name)
}
console.log(`✓ secondaryColor: ${count} two-tone icons match in React, Vue and the MCP server`)

// Svelte components are source files: compile a sample for the server, next to the originals so their imports resolve.
const dir = join(root, 'packages/svelte/dist')
const made = []
const build = (file, out, fix = s => s) => {
  const { js } = compile(readFileSync(file, 'utf8'), { generate: 'server', filename: file })
  writeFileSync(out, fix(js.code))
  made.push(out)
}
try {
  const { render: renderSvelte } = await load('svelte', 'svelte/server')
  build(join(dir, 'IconBase.svelte'), join(dir, 'IconBase.check.js'))
  const sample = loadSets().flatMap(set => set.icons.filter(i => TWO_TONE.has(i.style) && /^(bell|house|wheel|phone|music-note-4|branching-paths-down|qr-code|smartphone-update|check|record|a-arrow-down|calendar)-/.test(i.name)).map(icon => ({ set, icon })))
  for (const { set, icon } of sample) {
    const file = join(dir, set.subpath, 'icons', `${icon.name}.svelte`)
    const out = file.replace(/\.svelte$/, '.check.js')
    build(file, out, s => s.replace('IconBase.svelte', 'IconBase.check.js'))
    const { default: Icon } = await import(pathToFileURL(out).href)
    const elements = JSON.parse(JSON.stringify(icon.elements))
    assert.deepEqual(shapes(renderSvelte(Icon, { props: { secondaryColor: COLOR } }).body), shapes(write(withSecondColor(elements, icon.name, COLOR))), `svelte: ${icon.name}`)
    assert.deepEqual(shapes(renderSvelte(Icon, { props: {} }).body), shapes(write(elements)), `svelte without the prop: ${icon.name}`)
  }
  console.log(`✓ secondaryColor: ${sample.length} sampled icons match in Svelte`)
} finally {
  for (const file of made) rmSync(file, { force: true })
}
