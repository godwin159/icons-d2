#!/usr/bin/env node
// Checks every built npm package against the icon sources. Run after `pnpm build`; exits 1 if anything is off.
//   counts    every icon in the sets is in each package's manifest, barrel and icon files; every src/icons/*.ts is exported
//   imports   React, Vue, Angular and animated barrels are imported in Node and each export looked at. Svelte and React
//             Native need their own compilers to load, so each path their barrels export is checked to exist instead.
//   tarball   `npm pack --dry-run` lists only the files a package is meant to ship
//   README    the header shows the logo from an absolute URL, and the name
import { execFile } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { loadSets, root } from './lib/icon-sets.mjs'

const run = promisify(execFile)
const sets = loadSets()
const total = sets.reduce((n, s) => n + s.icons.length, 0)
const problems = []
const check = (ok, message) => ok || problems.push(message)
const read = path => readFileSync(join(root, 'packages', path), 'utf8')
/** The first few of a list, for messages. */
const some = list => `${list.slice(0, 5).join(', ')}${list.length > 5 ? ` and ${list.length - 5} more` : ''}`

const LOGO = 'https://icons.d2studio.dev/readme-assets/logo.png'
const COMMON = /^(package\.json|README\.md|LICENSE|LICENSE-ICONS\.md)$/
const SUBPATH = `(${sets.map(s => s.subpath).filter(Boolean).join('|')})/`
const barrel = ext => new RegExp(`^dist/((${SUBPATH})?(icons/[a-z0-9-]+\\.${ext}|index\\.(js|d\\.ts)|manifest\\.json)|(create-icon|second-color)\\.(js|d\\.ts))$`)
const PACKAGES = {
  icons: { files: barrel('(js|d\\.ts)'), load: true },
  vue: { files: barrel('(js|d\\.ts)'), load: true },
  'react-native': { files: barrel('(js|d\\.ts)') },
  svelte: { files: new RegExp(`${barrel('svelte(\\.d\\.ts)?').source}|^dist/(IconBase\\.svelte(\\.d\\.ts)?|icon\\.(js|d\\.ts))$`) },
  // dist/lib is the compiled component, as ng-packagr writes it.
  angular: { files: new RegExp(`${barrel('(js|d\\.ts)').source}|^dist/([a-z-]+\\.(js|d\\.ts)|lib/.+)$`), load: true },
  svg: { files: new RegExp(`^(${SUBPATH})?(svg/[a-z0-9-]+\\.svg|sprite/[a-z-]+\\.svg|manifest\\.json)$`), dist: '' },
  animated: { files: /^dist\/((index|play|bake|types|lib\/[a-z]+|generated\/(index|all))\.(js|d\.ts)|(generated\/)?icons\/[a-z0-9-]+\.(js|d\.ts))$/ },
  mcp: { files: /^(dist\/[a-z-]+\.(js|d\.ts)|data\/icons\.json)$/ },
}

/** The static packages: each set's icons in the manifest, on disk and in the barrel. */
async function checkIcons(name, { dist = 'dist', load }) {
  let count = 0
  for (const set of sets) {
    const dir = join('packages', name, dist, set.subpath)
    const at = `${name}${set.subpath ? `/${set.subpath}` : ''}`
    const manifest = new Set(JSON.parse(readFileSync(join(root, dir, 'manifest.json'), 'utf8')).icons.map(i => i.name))
    const missing = set.icons.filter(i => !manifest.has(i.name)).map(i => i.name)
    check(!missing.length && manifest.size === set.icons.length, `${at}: manifest has ${manifest.size} of ${set.icons.length} icons ${some(missing)}`)
    if (name === 'svg') {
      const files = readdirSync(join(root, dir, 'svg')).filter(f => f.endsWith('.svg'))
      check(files.length === set.icons.length, `${at}: ${files.length} svg files for ${set.icons.length} icons`)
      count += files.length
      continue
    }
    const index = join(root, dir, 'index.js')
    const code = readFileSync(index, 'utf8')
    const lost = [...code.matchAll(/from '(\.[^']+)'/g)].map(m => m[1]).filter(p => !existsSync(join(dirname(index), p)))
    check(!lost.length, `${at}: index.js exports from missing files: ${some(lost)}`)
    const names = load ? new Set(Object.entries(await import(pathToFileURL(index).href)).filter(([, v]) => v).map(([k]) => k)) : new Set([...code.matchAll(/export \{ (?:default as )?(\w+) \}/g)].map(m => m[1]))
    // Angular's data objects may be named in camelCase.
    const exported = set.icons.filter(i => names.has(i.component) || names.has(i.component[0].toLowerCase() + i.component.slice(1)))
    check(exported.length === set.icons.length, `${at}: ${exported.length} of ${set.icons.length} icons exported`)
    count += exported.length
  }
  return `${count}/${total} icons ${name === 'svg' ? 'as files' : load ? 'imported' : 'exported'}`
}

async function checkAnimated() {
  const ids = readdirSync(join(root, 'packages/animated/src/icons')).filter(f => f.endsWith('.ts')).map(f => f.slice(0, -3))
  // By package name, so the `exports` map is what resolves it, as it is for someone who installed it.
  const from = pathToFileURL(join(root, 'packages/animated/package.json')).href
  const load = path => import(pathToFileURL(resolveExport(from, path)).href)
  const all = await load('@icons-d2/animated')
  const exported = Object.entries(all).filter(([k]) => k.endsWith('Animated')).map(([, v]) => v)
  let imported = 0
  for (const id of ids) {
    const icon = (await load(`@icons-d2/animated/icons/${id}`)).default
    const ok = icon.id === id && typeof icon.play === 'function' && icon.svg.startsWith('<svg ') && exported.includes(icon) && all.getMotion(id) === icon
    check(ok, `animated: ${id} is not exported correctly`)
    imported += ok
  }
  check(exported.length === ids.length && all.MOTIONS.length === ids.length, `animated: ${exported.length} exports and ${all.MOTIONS.length} MOTIONS for ${ids.length} files`)
  return `${imported}/${ids.length} animated icons imported`
}
/** Resolves a specifier through packages/animated's own `exports` map. */
function resolveExport(pkgUrl, specifier) {
  const { exports } = JSON.parse(readFileSync(new URL(pkgUrl), 'utf8'))
  const path = specifier.replace('@icons-d2/animated', '.')
  const id = path.match(/^\.\/icons\/(.+)$/)?.[1]
  const target = (id ? exports['./icons/*'] : exports[path]).import.replace('*', id)
  return join(dirname(new URL(pkgUrl).pathname), target)
}

async function checkPack(name, allowed) {
  const { stdout } = await run('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: join(root, 'packages', name), maxBuffer: 1 << 28 })
  const [{ files, size, version }] = JSON.parse(stdout)
  const stray = files.map(f => f.path).filter(p => !COMMON.test(p) && !allowed.test(p))
  check(!stray.length, `${name}: tarball has stray files: ${some(stray)}`)
  return `v${version} ${files.length} files, ${(size / 1e6).toFixed(1)} MB, ${stray.length} stray`
}

function checkReadme(name) {
  const readme = read(`${name}/README.md`)
  check(readme.startsWith('<div align="center">') && readme.includes(`<img src="${LOGO}" alt="D2 icons"`) && /^### D2 icons – /m.test(readme), `${name}: README header is missing the logo or the name`)
  check(JSON.parse(read(`${name}/package.json`)).description.startsWith('D2 icons'), `${name}: description doesn't start with "D2 icons"`)
}

const mcpIcons = () => {
  const n = JSON.parse(read('mcp/data/icons.json')).sets.reduce((sum, s) => sum + s.icons.length, 0)
  check(n === total, `mcp: ${n} of ${total} icons in data/icons.json`)
  return `${n}/${total} icons in its data`
}

// Angular libraries ship half compiled; outside an Angular build, its compiler has to be loaded to finish the job.
await import(pathToFileURL(createRequire(join(root, 'packages/angular/package.json')).resolve('@angular/compiler')).href)

const lines = await Promise.all(
  Object.entries(PACKAGES).map(async ([name, options]) => {
    checkReadme(name)
    const icons = name === 'animated' ? checkAnimated() : name === 'mcp' ? mcpIcons() : checkIcons(name, options)
    return `${name.padEnd(13)} ${(await icons).padEnd(38)} ${await checkPack(name, options.files)}`
  }),
)
console.log(lines.join('\n'))
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n${problems.map(p => `- ${p}`).join('\n')}`)
  process.exit(1)
}
console.log('\nAll packages check out.')
