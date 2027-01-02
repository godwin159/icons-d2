// Starts the built server (dist/cli.js) over stdio and calls every tool, as an MCP client would.
// Run after `pnpm build`: `pnpm --filter @icons-d2/mcp test`.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('../dist/cli.js', import.meta.url))
let child
let init
let nextId = 1
const pending = new Map()

function request(method, params = {}) {
  const id = nextId++
  child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`)
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject })
    setTimeout(() => reject(new Error(`timeout: ${method}`)), 10_000).unref()
  })
}

const call = async (name, args = {}) => {
  const res = await request('tools/call', { name, arguments: args })
  const body = res.content[0].text
  return { isError: res.isError ?? false, text: body, data: res.isError ? undefined : JSON.parse(body) }
}

before(async () => {
  child = spawn(process.execPath, [cli], { stdio: ['pipe', 'pipe', 'pipe'] })
  let buffer = ''
  child.stdout.on('data', chunk => {
    buffer += chunk
    let nl
    while ((nl = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, nl)
      buffer = buffer.slice(nl + 1)
      if (!line.trim()) continue
      const msg = JSON.parse(line)
      const p = pending.get(msg.id)
      if (!p) continue
      pending.delete(msg.id)
      if (msg.error) p.reject(new Error(JSON.stringify(msg.error)))
      else p.resolve(msg.result)
    }
  })
  init = await request('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'smoke', version: '0' } })
  assert.equal(init.serverInfo.name, 'icons-d2')
  child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`)
})

after(() => child?.kill())

test('lists the four tools', async () => {
  const { tools } = await request('tools/list')
  assert.deepEqual(tools.map(t => t.name).sort(), ['get_icon', 'list_animations', 'list_icon_sets', 'search_icons'])
  assert.ok(tools.find(t => t.name === 'get_icon').inputSchema.properties.platform.enum.includes('flutter'))
})

test('tells the agent to match stroke widths when mixing sets', async () => {
  const { tools } = await request('tools/list')
  for (const text of [init.instructions, tools.find(t => t.name === 'get_icon').description]) assert.match(text, /more than one set, pass the same strokeWidth/)
})

test('one strokeWidth gives Solar and Vadivam the same stroke', async () => {
  for (const [name, set] of [['bell-linear', 'solar'], ['bell', 'vadivam']]) {
    const { data } = await call('get_icon', { name, set, strokeWidth: 1.75 })
    const widths = [...data.code.matchAll(/stroke-width="([\d.]+)"/g)].map(m => m[1])
    assert.ok(widths.length > 0 && widths.every(w => w === '1.75'), `${set}: ${widths}`)
  }
})

test('Solar and Vadivam get a stroke of 2 at 16px and below', async () => {
  const get = async (args) => (await call('get_icon', args)).data
  const widths = svg => [...svg.matchAll(/stroke-width="([\d.]+)"/g)].map(m => m[1])
  for (const [name, set] of [['bell-linear', 'solar'], ['bell-line-dual', 'solar'], ['bell', 'vadivam'], ['bell-duotone', 'vadivam']]) {
    for (const size of [12, 16]) {
      assert.ok(widths((await get({ name, set, size })).code).every(w => w === '2'), `${name} ${size}`)
      assert.match((await get({ name, set, size, platform: 'react' })).code, /strokeWidth=\{2\}/)
    }
    for (const size of [undefined, 17, 20, 24]) {
      assert.ok(widths((await get({ name, set, size })).code).every(w => w === '1.5'), `${name} ${size}`)
      assert.doesNotMatch((await get({ name, set, size, platform: 'react' })).code, /strokeWidth/)
    }
    // A width that was asked for wins.
    assert.ok(widths((await get({ name, set, size: 16, strokeWidth: 1.5 })).code).every(w => w === '1.5'))
  }
  // Filled styles and sets already drawn at 2 stay as they are.
  for (const [name, set] of [['bell-bold', 'solar'], ['bell-solid', 'vadivam'], ['home', 'pixelarticons'], ['home', 'sticker']]) {
    const data = await get({ name, set, size: 16, platform: 'react' })
    assert.doesNotMatch(data.code, /strokeWidth/, name)
    assert.ok(!data.notes?.some(n => n.includes('thin')), name)
  }
  for (const platform of ['astro', 'android', 'html-sprite']) {
    const data = await get({ name: 'bell-linear', size: 16, platform })
    assert.ok(data.notes.some(n => n.includes("can't change it")), platform)
    assert.ok(widths(data.svg).every(w => w === '2'), platform)
  }
})

test('list_icon_sets reports every set', async () => {
  const { data } = await call('list_icon_sets')
  assert.deepEqual(data.map(s => s.id), ['solar', 'pixelarticons', 'withicons-sticker', 'vadivam'])
  assert.equal(data[0].icons, 10157)
  assert.equal(data[0].license.attributionRequired, true)
})

test('search_icons ranks the exact shape first', async () => {
  const { data } = await call('search_icons', { query: 'bell', style: 'linear' })
  assert.deepEqual(data.results[0].icons, ['bell-linear'])
  const sticker = await call('search_icons', { query: 'home', set: 'sticker' })
  assert.ok(sticker.data.results.every(r => r.set === 'withicons-sticker'))
  assert.equal((await call('search_icons', { query: 'x', set: 'nope' })).isError, true)
  const partial = await call('search_icons', { query: 'shopping cart', style: 'linear' })
  assert.ok(partial.data.results.some(r => r.shape.includes('cart')))
  const home = await call('search_icons', { query: 'home' })
  assert.equal(home.data.results[0].shape, 'home')
  assert.equal(home.data.results[0].icons.length, 7)
  assert.equal(home.data.results[0].icons[0], 'home-linear')
})

test('search_icons accepts a style by id or label, in any case', async () => {
  const names = async (style, set) => (await call('search_icons', { query: 'bell', style, set })).data.results.flatMap(r => r.icons)
  const linear = await names('linear')
  assert.ok(linear.length > 0 && linear.every(n => n.endsWith('-linear')))
  assert.deepEqual(await names('Linear'), linear)
  assert.deepEqual(await names(' Bold Duotone '), await names('bold-duotone'))
  const unknown = await call('search_icons', { query: 'bell', style: 'nope' })
  assert.equal(unknown.isError, true)
  assert.match(unknown.text, /Unknown style "nope".*bold-duotone.*regular/)
  const wrongSet = await call('search_icons', { query: 'bell', style: 'linear', set: 'vadivam' })
  assert.equal(wrongSet.isError, true)
  assert.match(wrongSet.text, /Unknown style "linear" in vadivam\. Known: outline, solid, duotone\./)
})

test('get_icon returns SVG with size, color and scaled stroke', async () => {
  const { data } = await call('get_icon', { name: 'bell-linear', size: 32, color: '#9875ff', strokeWidth: 3 })
  assert.match(data.code, /^<svg [^>]*width="32" height="32"[^>]*color="#9875ff"/)
  assert.match(data.code, /stroke-width="3"/)
  assert.match(data.license.credit, /480 Design/)
  assert.match(data.animated, /Ring/)
  assert.ok(data.otherStyles.includes('bell-bold'))
})

const PLATFORMS = ['svg', 'react', 'react-native', 'vue', 'svelte', 'angular', 'astro', 'swift', 'flutter', 'android', 'html-sprite']

test('icons come in currentColor unless a color is asked for', async () => {
  for (const [name, set] of [['bell-linear', 'solar'], ['bell-bold', 'solar'], ['bell-bold-duotone', 'solar'], ['bell-line-dual', 'solar'], ['home', 'pixelarticons'], ['bell', 'vadivam'], ['bell-solid', 'vadivam'], ['bell-duotone', 'vadivam']]) {
    for (const platform of PLATFORMS) {
      const { data } = await call('get_icon', { name, set, platform })
      const svg = data.svg ?? data.code
      const paint = [...svg.matchAll(/(?:fill|stroke)="([^"]*)"/g)].map(m => m[1])
      assert.ok(paint.includes('currentColor') && paint.every(p => p === 'currentColor' || p === 'none'), `${name} ${platform}: ${paint}`)
      assert.doesNotMatch(data.code, /#[0-9a-f]{6}|Color\(|secondary|[ (]color[=:]/i, `${name} ${platform}`)
    }
  }
})

test('Sticker icons keep their own colors', async () => {
  const { data } = await call('get_icon', { name: 'home', set: 'sticker' })
  assert.match(data.code, /(?:fill|stroke)="#[0-9a-f]{3,6}"/i)
})

test('the server tells the agent to leave colors out unless asked', async () => {
  const { tools } = await request('tools/list')
  for (const text of [init.instructions, tools.find(t => t.name === 'get_icon').description]) {
    assert.match(text, /Leave color out unless the user names a color/)
    assert.match(text, /secondaryColor only when the user asks/)
  }
  assert.match(init.instructions, /pick a plain style: Solar linear/)
})

test('secondaryColor draws two colors on request', async () => {
  const ask = (name, platform, more) => call('get_icon', { name, platform, secondaryColor: '#ff8904', ...more }).then(r => r.data)
  const svg = await ask('bell-bold-duotone', 'svg')
  assert.match(svg.code, /fill="#ff8904"/)
  assert.match(svg.code, /fill="currentColor"/)
  assert.doesNotMatch(svg.code, /opacity/)
  assert.match((await ask('bell-duotone', 'svg', { set: 'vadivam' })).code, /#ff8904/)
  for (const [platform, needle] of [['react', 'secondaryColor="#ff8904"'], ['svelte', 'secondaryColor="#ff8904"'], ['vue', 'secondary-color="#ff8904"'], ['angular', 'secondaryColor="#ff8904"']]) {
    assert.ok((await ask('bell-bold-duotone', platform)).code.includes(needle), platform)
  }
  for (const platform of ['react-native', 'astro', 'swift', 'flutter', 'android', 'html-sprite']) {
    const data = await ask('bell-bold-duotone', platform)
    assert.doesNotMatch(data.code, /ff8904/i, platform)
    assert.match(data.svg, /#ff8904/, platform)
    assert.ok(data.notes.some(n => n.includes('two colors')), platform)
  }
  const plain = await ask('bell-linear', 'react')
  assert.doesNotMatch(plain.code + plain.svg, /ff8904/)
  assert.ok(plain.notes.some(n => n.includes('bell-bold-duotone')))
  assert.match((await ask('bell-bold-duotone', 'svg', { secondaryColor: '"><script>' })).code, /&quot;>&lt;script>/)
})

test('get_icon writes each platform snippet', async () => {
  const expect = {
    react: "import { BellLinear } from '@icons-d2/react'",
    'react-native': "import BellLinear from '@icons-d2/react-native/icons/bell-linear'",
    vue: "import { BellLinear } from '@icons-d2/vue'",
    svelte: "import { BellLinear } from '@icons-d2/svelte'",
    angular: "import { SolarIcon, BellLinear } from '@icons-d2/angular'",
    astro: "import BellLinear from '@icons-d2/svg/svg/bell-linear.svg'",
    swift: 'SolarIconView(.bellLinear, color: Color(red: 0.596, green: 0.459, blue: 1)',
    flutter: 'SolarIcon(SolarIcons.bellLinear, color: Color(0xFF9875FF)',
    android: 'IconsR.drawable.solar_bell_linear',
    'html-sprite': '<use href="/icons/linear.svg#bell" />',
  }
  for (const [platform, needle] of Object.entries(expect)) {
    const { data } = await call('get_icon', { name: 'bell-linear', platform, color: '#9875ff' })
    assert.ok(data.code.includes(needle), `${platform}: ${data.code}`)
  }
})

test('get_icon escapes labels for each platform', async () => {
  const cases = [
    ['react', 'Bell', 'title="Bell"'],
    ['react', 'Say "hi"', 'title={"Say \\"hi\\""}'],
    ['react-native', 'Say "hi"', 'title={"Say \\"hi\\""}'],
    ['svelte', 'Say "hi"', 'title={"Say \\"hi\\""}'],
    ['svelte', 'Use {name}', 'title={"Use {name}"}'],
    ['astro', 'Say "hi"', 'aria-label={"Say \\"hi\\""}'],
    ['vue', 'Say "hi"', 'title="Say &quot;hi&quot;"'],
    ['angular', "it's `x`", 'title="it\'s &#96;x&#96;"'],
    ['angular', 'Pay ${x}', 'title="Pay &#36;{x}"'],
    ['angular', 'Use {{ x }}', '[title]="\'Use &#92;u007b&#92;u007b x }}\'"'],
    ['swift', 'Say "hi"', 'label: "Say \\"hi\\""'],
    ['flutter', "it's $amount", "semanticLabel: 'it\\'s \\$amount'"],
    ['android', 'Pay $amount', 'contentDescription = "Pay \\$amount"'],
  ]
  for (const [platform, label, needle] of cases) {
    const { data } = await call('get_icon', { name: 'bell-linear', platform, label })
    assert.ok(data.code.includes(needle), `${platform}: ${data.code}`)
  }
})

test('get_icon handles other sets and their naming rules', async () => {
  const px = await call('get_icon', { name: 'home', set: 'pixelarticons', platform: 'react' })
  assert.match(px.data.code, /import \{ Home \} from '@icons-d2\/react\/pixelarticons'/)
  const sticker = await call('get_icon', { name: 'home', set: 'withicons-sticker', platform: 'android', color: '#ff0000' })
  assert.match(sticker.data.code, /wis_home/)
  assert.match(sticker.data.code, /Color\.Unspecified/)
  assert.ok(sticker.data.notes.some(n => n.includes('own colors')))
  const dart = await call('get_icon', { name: 'switch', set: 'pixelarticons', platform: 'flutter' })
  assert.match(dart.data.code, /Pixelarticons\.switch_/)
})

test('get_icon suggests close names for an unknown icon', async () => {
  const res = await call('get_icon', { name: 'bel-linear' })
  assert.equal(res.isError, true)
  assert.match(res.text, /Closest:/)
})

test('list_animations lists the motions', async () => {
  const { data } = await call('list_animations')
  assert.ok(data.motions.some(m => m.icon === 'bell-linear' && m.trigger === 'hover'))
  assert.ok(data.motions.some(m => m.icon === 'hamburger-menu-linear' && m.trigger === 'toggle'))
  assert.ok(data.motions.some(m => m.icon === 'sidebar-open-linear' && m.trigger === 'hold'))
  assert.ok(data.motions.some(m => m.icon === 'sidebar-close-linear' && m.trigger === 'hold'))
  assert.ok(data.motions.some(m => m.id === 'arrow-right-linear-relay' && m.icon === 'arrow-right-linear' && m.trigger === 'press' && m.ownSvg))
})
