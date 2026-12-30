<div align="center">

<br/>

<a href="https://icons.d2studio.dev"><img src="https://icons.d2studio.dev/readme-assets/logo.png" alt="D2 icons" width="240" /></a>

<br/>

### D2 icons – Open-source animated icons for the web

[![npm](https://img.shields.io/npm/v/@icons-d2/animated?style=flat-square&label=%40icons-d2%2Fanimated&color=785CFF)](https://www.npmjs.com/package/@icons-d2/animated)
[![Docs](https://img.shields.io/badge/Docs-icons.d2studio.dev-785CFF?style=flat-square)](https://icons.d2studio.dev/docs/installation)
[![License](https://img.shields.io/badge/License-MIT%20%2B%20CC%20BY%204.0-785CFF?style=flat-square)](https://github.com/godwin159/icons-d2/blob/main/LICENSE-ICONS.md)

<br/>

<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/home.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/search.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/heart.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/star.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/bell.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/camera.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/calendar.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/gift.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/rocket.svg" alt="" width="36" height="36" />&nbsp;
<img src="https://cdn.jsdelivr.net/npm/@icons-d2/svg@0.1.0/sticker/svg/cloud.svg" alt="" width="36" height="36" />&nbsp;

</div>

<br/>

Animated icons in [Solar](https://icon-sets.iconify.design/solar/)'s Linear style. Each motion moves, scales, rotates or
draws the icon's shapes with the Web Animations API. No dependencies; works in React, Vue, Svelte, Angular and plain HTML.

## Installation

```bash
npm install @icons-d2/animated
# or
pnpm add @icons-d2/animated
# or
yarn add @icons-d2/animated
```

## Quick Start

Each export carries its artwork (`svg`) and its motion (`play`), so one import is all you need:

```js
import { CopyLinearCheckAnimated, playMotion } from '@icons-d2/animated'

const button = document.querySelector('#copy-button')
button.innerHTML = CopyLinearCheckAnimated.svg
const svg = button.querySelector('svg')
const { id } = CopyLinearCheckAnimated
button.addEventListener('pointerenter', () => playMotion(svg, id, { on: true }))
button.addEventListener('pointerleave', () => playMotion(svg, id, { on: false }))
button.addEventListener('click', () => playMotion(svg, id, { press: true }))
```

`playMotion` looks icons up by id, so it brings every motion with it. To bundle only the icon you use, import it on its
own and call its `play` (or `press`):

```js
import RefreshLinearAnimated from '@icons-d2/animated/icons/refresh-linear'

RefreshLinearAnimated.play(svg, { reduced: false, on: false })
```

### CDN / HTML Script Tag

No install or build step:

```html
<button id="bell" aria-label="Notifications"></button>

<script type="module">
  import bell from 'https://cdn.jsdelivr.net/npm/@icons-d2/animated@0.2.0/dist/generated/icons/bell-linear.js'

  const button = document.querySelector('#bell')
  button.innerHTML = bell.svg
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  button.addEventListener('pointerenter', () => bell.play(button.firstChild, { reduced, on: false }))
</script>
```

## Icons

<!-- motions -->

| Icon | Export | Motion | Trigger | Own artwork |
| --- | --- | --- | --- | --- |
| `add-circle-linear` | `AddCircleLinearAnimated` | Add ↔ close | toggle |  |
| `arrow-right-down-linear-trend` | `ArrowRightDownLinearTrendAnimated` | Trend down ↔ up | hold |  |
| `arrow-right-linear-nudge` | `ArrowRightLinearNudgeAnimated` | Nudge | hold | yes |
| `arrow-right-linear-relay` | `ArrowRightLinearRelayAnimated` | Relay | press | yes |
| `arrow-right-up-linear-exit` | `ArrowRightUpLinearExitAnimated` | Exit | hover | yes |
| `arrow-right-up-linear-launch` | `ArrowRightUpLinearLaunchAnimated` | Launch | press | yes |
| `arrow-right-up-linear-trend-flat` | `ArrowRightUpLinearTrendFlatAnimated` | Trend up ↔ flat | hold |  |
| `bell-linear` | `BellLinearAnimated` | Ring | hover |  |
| `check-circle-linear` | `CheckCircleLinearAnimated` | Draw check | hover |  |
| `copy-linear-check` | `CopyLinearCheckAnimated` | Copy → copied | hold + press | yes |
| `copy-linear` | `CopyLinearAnimated` | Duplicate | hold |  |
| `download-minimalistic-linear` | `DownloadMinimalisticLinearAnimated` | Download | hover |  |
| `eye-linear` | `EyeLinearAnimated` | Blink | hover |  |
| `hamburger-menu-linear` | `HamburgerMenuLinearAnimated` | Menu ↔ close | toggle |  |
| `heart-linear` | `HeartLinearAnimated` | Beat | hover |  |
| `magnifier-linear` | `MagnifierLinearAnimated` | Search | hover |  |
| `map-arrow-right-linear` | `MapArrowRightLinearAnimated` | Send | hold + press | yes |
| `refresh-linear` | `RefreshLinearAnimated` | Spin | hover |  |
| `settings-linear` | `SettingsLinearAnimated` | Turn | hover |  |
| `sidebar-close-linear` | `SidebarCloseLinearAnimated` | Close sidebar | hold | yes |
| `sidebar-open-linear` | `SidebarOpenLinearAnimated` | Open sidebar | hold | yes |
| `sun-2-linear` | `Sun2LinearAnimated` | Light ↔ dark | toggle | yes |
| `trash-bin-minimalistic-linear` | `TrashBinMinimalisticLinearAnimated` | Open lid | hover |  |
| `tuning-4-linear-wave` | `Tuning4LinearWaveAnimated` | Equalize | hold + press | yes |
| `tuning-4-linear` | `Tuning4LinearAnimated` | Tune | hold | yes |

<!-- /motions -->

`hover` motions play once per trigger. `press` motions play once per click. `toggle` motions animate between two states:
pass `on` to say which one. `hold` motions keep a pose while the pointer stays: pass `on: true` on enter and `on: false`
on leave; those marked `+ press` also play on click, with `press: true`. When the user prefers reduced motion, motions
become a short opacity dip and toggles switch instantly.

Icons with their own artwork move shapes the plain Solar icon doesn't have, so render their `svg`. The others play on
the matching icon from any icons-d2 package too.

## With a Framework

```tsx
import { useRef } from 'react'
import { BellLinear } from '@icons-d2/react'
import { playMotion } from '@icons-d2/animated'

export function BellButton() {
  const ref = useRef<SVGSVGElement>(null)
  return (
    <button type="button" aria-label="Notifications" onPointerEnter={() => ref.current && playMotion(ref.current, 'bell-linear')}>
      <BellLinear ref={ref} />
    </button>
  )
}
```

`playMotion(svg, id, { on, press, reduced })` returns the running `Animation`s, or `[]` when the icon has no motion.
`reduced` defaults to the user's `prefers-reduced-motion` setting. Let a hover or press motion finish before you start it again:
check `animations.some(a => a.playState === 'running')`.

Plain HTML works the same way:

```js
import { playMotion } from '@icons-d2/animated'

const svg = document.querySelector('#menu-button svg')
let open = false
document.querySelector('#menu-button').addEventListener('click', () => {
  open = !open
  playMotion(svg, 'hamburger-menu-linear', { on: open })
})
```

## Bake a Motion into an SVG File

`bakeMotion(id, svgMarkup?)` returns the icon as a standalone SVG that animates on a loop with CSS keyframes and no
script, for an `<img>`, a design tool or a platform without the Web Animations API. It runs in a browser.

```js
import { bakeMotion } from '@icons-d2/animated'

const baked = bakeMotion('bell-linear')
baked.svg    // standalone SVG with an inline <style>
baked.markup // the SVG without its <style>
baked.css    // the keyframes on their own
```

## API

- `<Id>Animated`, e.g. `BellLinearAnimated`: one animated icon (`id`, `name`, `variant`, `label`, `trigger`, `svg`,
  `ownSvg`, `play`, `press`). Also at `@icons-d2/animated/icons/<id>`.
- `MOTIONS`: every animated icon.
- `MOTION_NAMES`: every id.
- `getMotion(id)`: one animated icon, or `undefined`.
- `playMotion(svg, id, { on, press, reduced })`: plays a motion on a rendered icon.
- `bakeMotion(id, svgMarkup?)`: bakes a motion into CSS keyframes.
- `partsOf(svg)`, `EASE_OUT`, `EASE_IN_OUT`: helpers for writing your own motions.

## Other Platforms

| Platform | Package | Install from |
| --- | --- | --- |
| React | [`@icons-d2/react`](https://www.npmjs.com/package/@icons-d2/react) | npm |
| React Native | [`@icons-d2/react-native`](https://www.npmjs.com/package/@icons-d2/react-native) | npm |
| Vue | [`@icons-d2/vue`](https://www.npmjs.com/package/@icons-d2/vue) | npm |
| Svelte | [`@icons-d2/svelte`](https://www.npmjs.com/package/@icons-d2/svelte) | npm |
| Angular | [`@icons-d2/angular`](https://www.npmjs.com/package/@icons-d2/angular) | npm |
| SVG files | [`@icons-d2/svg`](https://www.npmjs.com/package/@icons-d2/svg) | npm |
| AI agents (MCP) | [`@icons-d2/mcp`](https://www.npmjs.com/package/@icons-d2/mcp) | npm |
| SwiftUI, UIKit, AppKit | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/swift#readme) | Swift Package Manager |
| Flutter | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/flutter#readme) | git |
| Android | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/android#readme) | JitPack |

## License

The code is MIT ([LICENSE](./LICENSE)). The icons are Solar by 480 Design, CC BY 4.0; the sidebar pair
uses Solar's square frame with a divider and chevrons added by icons-d2. Full notices are in
[LICENSE-ICONS.md](./LICENSE-ICONS.md).
