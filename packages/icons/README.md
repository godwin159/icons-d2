<div align="center">

<a href="https://icons.d2studio.dev"><img src="https://icons.d2studio.dev/readme-assets/logo.png" alt="D2 icons" width="100%" /></a>

<br/>

### D2 icons – 18,800+ open-source icons for React

[![npm](https://img.shields.io/npm/v/@icons-d2/react?style=flat-square&label=%40icons-d2%2Freact&color=785CFF)](https://www.npmjs.com/package/@icons-d2/react)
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

18,838 icons from four open-source sets as typed React components. Import one icon and only that icon lands in your bundle.

## Installation

```bash
npm install @icons-d2/react
# or
pnpm add @icons-d2/react
# or
yarn add @icons-d2/react
```

## Quick Start

```tsx
import { HomeLinear, StarBold } from '@icons-d2/react'

export function Example() {
  return (
    <>
      <HomeLinear />
      <StarBold size={20} title="Favorite" />
    </>
  )
}
```

## Options & Props

| Prop          | Type               | Default          | Notes                                                 |
| ------------- | ------------------ | ---------------- | ----------------------------------------------------- |
| `size`        | `number \| string` | `24`             | Width and height                                      |
| `color`       | `string`           | `'currentColor'` | Any CSS color                                         |
| `secondaryColor` | `string` | — | Second part of two-tone icons: Solar Line Dual, Line Duotone, Bold Duotone; Vadivam Duotone |
| `strokeWidth` | `number \| string` | `1.5` / `2`      | Stroked styles only. Solar 1.5, Sticker 2, Vadivam 1.5 |
| `title`       | `string`           | —                | Accessible name; without it the icon is `aria-hidden` |

Other props go to the `<svg>`. Deep imports work too: `import HomeLinear from '@icons-d2/react/icons/home-linear'`.

## Icon Sets

| Set | Import from | Icons | Styles | License |
| --- | --- | --- | --- | --- |
| [Solar](https://icon-sets.iconify.design/solar/) | `@icons-d2/react` | 10,157 | Linear, Line Duotone, Line Dual, Broken, Outline, Bold, Bold Duotone | CC BY 4.0 |
| [Pixelarticons](https://icon-sets.iconify.design/pixelarticons/) | `@icons-d2/react/pixelarticons` | 1,036 | Regular, Sharp, Solid | MIT |
| [withicons Sticker](https://icon-sets.iconify.design/withicons-sticker/) | `@icons-d2/react/sticker` | 1,000 | Sticker (multicolor) | MIT |
| [Vadivam](https://vadivam.praveenjuge.com) | `@icons-d2/react/vadivam` | 6,645 | Outline, Solid, Duotone | MIT |

Names can repeat across sets, so each set has its own entry point.

### Pixelarticons

```tsx
import { Home, HomeSharp, MugSolid } from '@icons-d2/react/pixelarticons'
import Home from '@icons-d2/react/pixelarticons/icons/home' // deep import

<MugSolid size={48} color="#ffb575" title="Coffee" />
```

Styles are Regular (no suffix: `home` → `Home`), Sharp (`-sharp`, 332 icons: `HomeSharp`) and Solid (`-solid`, 53
icons: `MugSolid`). The icons are filled shapes on a 24-unit pixel grid: `strokeWidth` does nothing, and sizes that are
multiples of 24 keep every pixel crisp. `color` works as for Solar.

### withicons Sticker

```tsx
import { Home, Search } from '@icons-d2/react/sticker'
import Home from '@icons-d2/react/sticker/icons/home' // deep import

<Home size={48} strokeWidth={2.5} title="Home" />
```

One style, no name suffix (`home` → `Home`). The icons are multicolor: each carries its own palette (dark outline,
colored line, white fill, shine, soft shadow, sparkles), so `color` has no effect. `strokeWidth` defaults to `2` (the
colored line); the outline (3.1) and shine (0.64) scale with it.

### Vadivam

```tsx
import { Bell, Search } from '@icons-d2/react/vadivam'
import Bell from '@icons-d2/react/vadivam/icons/bell' // deep import

<Bell size={48} color="#ffb575" strokeWidth={2.5} title="Notifications" />
```

Outline has no name suffix (`bell` → `Bell`); Solid adds `-solid` (`BellSolid`) and Duotone `-duotone` (`BellDuotone`).
The icons are painted in `currentColor`, so `color` works as for Solar. Outline and Duotone are strokes with round caps,
and `strokeWidth` defaults to `1.5`, as in Solar; Solid is filled shapes, so `strokeWidth` does nothing. For a
second color in Duotone, pass `secondaryColor`.

## Other Platforms

| Platform | Package | Install from |
| --- | --- | --- |
| React Native | [`@icons-d2/react-native`](https://www.npmjs.com/package/@icons-d2/react-native) | npm |
| Vue | [`@icons-d2/vue`](https://www.npmjs.com/package/@icons-d2/vue) | npm |
| Svelte | [`@icons-d2/svelte`](https://www.npmjs.com/package/@icons-d2/svelte) | npm |
| Angular | [`@icons-d2/angular`](https://www.npmjs.com/package/@icons-d2/angular) | npm |
| SVG files | [`@icons-d2/svg`](https://www.npmjs.com/package/@icons-d2/svg) | npm |
| Animated icons | [`@icons-d2/animated`](https://www.npmjs.com/package/@icons-d2/animated) | npm |
| AI agents (MCP) | [`@icons-d2/mcp`](https://www.npmjs.com/package/@icons-d2/mcp) | npm |
| SwiftUI, UIKit, AppKit | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/swift#readme) | Swift Package Manager |
| Flutter | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/flutter#readme) | git |
| Android | [Setup guide](https://github.com/godwin159/icons-d2/tree/main/packages/android#readme) | JitPack |

## License

- Code: MIT (`LICENSE`).
- Solar icons: **Solar by 480 Design, CC BY 4.0** (`LICENSE-ICONS.md`). Credit the authors when you share the icons.
- Pixelarticons: **Pixelarticons by Gerrit Halfmann, MIT** (`LICENSE-ICONS.md`). Keep its notice in copies of the icons.
- withicons Sticker: **withicons Sticker by Evergrow, MIT** (`LICENSE-ICONS.md`). Keep its notice in copies of the
  icons.
- Vadivam: **Vadivam by Praveen Juge, MIT** (`LICENSE-ICONS.md`). Keep its notice in copies of the icons.
